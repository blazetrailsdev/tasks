---
title: "Add a raise-message parity signal to parity:api"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
packages: [scripts]
cluster: null
deps:
  - stats-feed-pinned-to-the-parsers-trailmap-runs
deps-rfc: []
est-loc: 550
priority: 7
pr: trails#11918
claim: "2026-12-27T02:38:34Z"
assignee: "mark-readers-accept-a-row-of-the-wrong-shape"
blocked-by: null
closed-reason: null
---

## Context

CLAUDE.md's fidelity contract requires "same error class, same message string,
same raise site", but the 2026-08-03 api-signals audit found zero tooling for
message strings: `scripts/api-compare/literals.ts` compares only
default/constant values (587 compared, 1 differing), and error CLASS names
surface only as declarations via `parity:api`. Raise-site message strings are
unmeasured.

Proposed shape: extract `raise Klass, "literal"` sites in
`scripts/api-compare/extract-ruby-api.rb` alongside the existing call-walk
(`walk_for_calls`), match against `throw new Klass("literal")` in
`scripts/api-compare/extract-ts-api.ts`, per matched method pair; ratchet with
the shared baseline machinery from `lint-call-mismatches.ts`
(`diffAgainstBaseline` / `reseed` / `missingScope`). Interpolated messages
(`#{...}` / template literals) need a normalization story — comparing the
literal fragments around the interpolation is likely sufficient for a first
cut.

## Acceptance criteria

- A new advisory dimension in `parity:api` output lists matched pairs whose
  Ruby body raises with a message literal the TS body does not throw
  (class mismatch or message-fragment mismatch).
- A seeded only-shrink baseline plus lint gates new mismatches in CI, same
  contract as the call ratchets (NEW fails, STALE fails, partial-scope guard).
- `weakCalls`-style noise control: raises whose class resolution is ambiguous
  are excluded from the population, not baselined.

## Re-verified 2026-08-17 (draft sweep)

Still valid. `ls scripts/api-compare/` shows no error/message/raise extractor — the
dimension remains unbuilt. `literals.ts` still compares only default/constant
values (698 compared, 1 differing on the 2026-08-17 run, up from 587).
Title was a slug placeholder; set to a real title.

## Under the parity-one-stack RFC, 2026-12-24

- Take a fresh count on `main` first and put it in the PR body. The counts above are months old, and
  paths under `scripts/api-compare/` are now under `packages/parity/lib/api-compare/`.
- Report the class and the message fragments as two counts, so that a noisy one can stay report-only.
- The gate is one more entry in the `GATES` table of `packages/parity/lib/comparison.ts`.
- **Stats database.** The count reaches the stats database only as a new key under `marks` in
  `package-summary.json`, which trailmap stores without a change. The gate prints no line that has the
  shape of a compare summary, its CI command is classified as no compare step, and it changes no
  existing summary line.

## Measured 2026-12-26

Built and measured beside `dead-port-gate-skips-class-methods-and-public-functions`, then taken out of that
PR because the committed marks (about 33 packages) put it over the 1000-line limit. On `main` at
`5a45a6e3c7`, with the patch below: 1,694 raises with a message literal in matched pairs, 58 whose class the
TS body does not throw, 57 whose class it throws with other text.

- The message goes into the skeleton stream as `msg:<Class>:<JSON list of the text between
interpolations>`, after `throw:<Class>`. The owner resolution, inlined bodies and same-file helpers of
  `call-skeletons.json` then apply without new code; no arm verdict reads the token.
- A lint reads `call-skeletons.json`, splices the TS helpers (`spliceHelperSkeletons`), and looks for each
  Ruby token of the row's own stream in the TS one. It follows `lint-arm-throws.ts`, bump ledger included.
- A Ruby class whose last segment is `Error` is ambiguous (`Zeitwerk::Error` is `ZeitwerkError`,
  `PG::Error` is `PgError`): most of the 58, `zeitwerk` 17 and `rack` 8. Leave it out unless TS throws it.
- Fold casing before comparing text (`query_constraints:` is `queryConstraints:`) and `rails` to `trails`.
  Neither is a deviation.
- What stays is real: `raise "..."` ported as `new Error` (`trailties/paths.ts`, `racc/parser.ts`),
  `ArgumentError` as `TypeError` (`actionview/template/resolver.ts`), and pagy's `OptionError`, whose text
  the port replaces.
- Both counts are quiet enough to gate.

```diff
diff --git a/packages/parity/lib/api-compare/extract-ruby-api.rb b/packages/parity/lib/api-compare/extract-ruby-api.rb
index 99576eec1b..58f9e6ff8c 100644
--- a/packages/parity/lib/api-compare/extract-ruby-api.rb
+++ b/packages/parity/lib/api-compare/extract-ruby-api.rb
@@ -4781,6 +4781,8 @@ class ApiExtractor
     if (name == "raise" && kernel_raise?(recv)) || (name == "fail" && recv.nil? && !@defines_fail && !fail_with_symbol?(args))
       const = skeleton_raise_class(args)
       tokens << (const ? "throw:#{const}" : "throw")
+      message = raise_message(const, args)
+      tokens << message if message
     elsif name == "new"
       const = skeleton_const_name(recv)
       tokens << (const ? "new:#{const}" : "ref:new")
@@ -4832,6 +4834,62 @@ class ApiExtractor
     skeleton_const_name(first)
   end

+  # `msg:<Class>:<fragments>`: the message a `raise` writes, as a JSON list of
+  # the text between its interpolations. A raise of a variable or a computed
+  # class, or with a computed message, has none. The TS counterpart is
+  # extract-ts-api.ts#thrownMessage, and lint-raise-messages.ts compares the two.
+  def raise_message(const, args)
+    args = args[1] if args.is_a?(Array) && args[0] == :arg_paren
+    list = args.is_a?(Array) && args[0] == :args_add_block ? args[1] : args
+    return unless list.is_a?(Array) && list[0].is_a?(Array)
+
+    first, second = list
+    unless second
+      call = first[0] == :method_add_arg ? first[1] : first
+      if call[0] == :call || call[0] == :command_call
+        return unless const
+
+        given = call.equal?(first) ? call[4] : first[2]
+        given = given[1] if given.is_a?(Array) && given[0] == :arg_paren
+        given = given[1] if given.is_a?(Array) && given[0] == :args_add_block
+        parts = Array(given).lazy.filter_map { |arg| message_parts(arg) }.first
+      else
+        const = "RuntimeError"
+        parts = message_parts(first)
+      end
+    end
+    parts ||= message_parts(second)
+    return unless const && parts
+
+    fragments = parts.chunk_while { |a, b| a && b }.map { |run| run.join.gsub(/\s+/, " ").strip }
+    fragments.reject!(&:empty?)
+    "msg:#{const}:#{JSON.generate(fragments)}" unless fragments.empty?
+  end
+
+  # A string expression's literal parts in order, nil for each interpolation.
+  def message_parts(node)
+    return unless node.is_a?(Array)
+
+    case node[0]
+    when :string_literal
+      node[1].drop(1).map { |part| part[0] == :@tstring_content ? unescaped_text(part) : nil }
+    when :string_concat then node.drop(1).flat_map { |part| message_parts(part) }
+    when :paren then message_parts(node[1].is_a?(Array) && node[1][0].is_a?(Array) ? node[1][0] : node[1])
+    when :binary
+      sides = [message_parts(node[1]), message_parts(node[3])]
+      sides.flat_map { |side| side || [nil] } if node[2] == :+ && sides.any?
+    when :call then message_parts(node[1]) if %w[squish strip chomp freeze].include?(ident_name(node[3]))
+    end
+  end
+
+  def unescaped_text(part)
+    text = part[1]
+    opener = string_opener_at(part[2]) if text.include?("\\")
+    return text.gsub(/\\([\\'])/, '\1') if opener && raw_string_opener?(opener)
+
+    text.gsub(/\\(.)/m) { { "n" => "\n", "t" => "\t", "s" => " ", "e" => "\e", "\n" => "" }.fetch($1, $1) }
+  end
+
   def skeleton_const_name(recv)
     return nil unless recv.is_a?(Array)
     return recv[1][1] if recv[0] == :var_ref && recv[1].is_a?(Array) && recv[1][0] == :@const
--- a/packages/parity/lib/api-compare/extract-ts-api.ts
+++ b/packages/parity/lib/api-compare/extract-ts-api.ts
@@ -8544,6 +8544,8 @@
               : undefined
           : undefined;
         tokens.push(cls === undefined ? "throw" : `throw:${cls}`);
+        const message = cls === undefined ? undefined : thrownMessage(thrown as ts.NewExpression);
+        if (message !== undefined) tokens.push(`msg:${cls}:${message}`);
         break;
       }
       case ts.SyntaxKind.NewExpression: {
@@ -8631,6 +8633,49 @@
   // (`= (x) => where(x)`) IS the call site, and Ruby's walk_for_skeleton covers it.
   visit(node);
   return tokens.length === 0 ? undefined : tokens;
+}
+
+/**
+ * The message a thrown construction writes, in the spelling of
+ * extract-ruby-api.rb#raise_message: a JSON list of the text between its
+ * interpolations, off the first argument that has any.
+ */
+function thrownMessage(thrown: ts.NewExpression): string | undefined {
+  for (const arg of thrown.arguments ?? []) {
+    const fragments = (messageParts(arg) ?? [])
+      .reduce<string[][]>(
+        (runs, part) => {
+          if (part === null) runs.push([]);
+          else runs.at(-1)!.push(part);
+          return runs;
+        },
+        [[]],
+      )
+      .map((run) => run.join("").replace(/\s+/g, " ").trim())
+      .filter((text) => text !== "");
+    if (fragments.length > 0) return JSON.stringify(fragments);
+  }
+  return undefined;
+}
+
+/** A string expression's literal parts in order, `null` for each interpolation. */
+function messageParts(node: ts.Expression): (string | null)[] | undefined {
+  if (ts.isStringLiteralLike(node)) return [node.text];
+  if (ts.isParenthesizedExpression(node)) return messageParts(node.expression);
+  if (ts.isTemplateExpression(node))
+    return [node.head.text, ...node.templateSpans.flatMap((span) => [null, span.literal.text])];
+  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
+    const sides = [messageParts(node.left), messageParts(node.right)];
+    return sides.some((side) => side) ? sides.flatMap((side) => side ?? [null]) : undefined;
+  }
+  if (ts.isCallExpression(node)) {
+    const callee = node.expression;
+    if (ts.isIdentifier(callee) && callee.text === "squish" && node.arguments[0])
+      return messageParts(node.arguments[0]);
+    if (ts.isPropertyAccessExpression(callee) && callee.name.text === "trim")
+      return messageParts(callee.expression);
+  }
+  return undefined;
 }

 function extractShapeTokens(node: ts.Node | undefined): string[] | undefined {
```
