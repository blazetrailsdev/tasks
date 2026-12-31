---
title: "tse-newline-cut-ends-an-unfinished-statement"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12096
claim: "2026-12-31T00:18:54Z"
assignee: "tse-block-call-on-an-inline-function-or-class-is-not-awaited"
blocked-by: null
closed-reason: null
---

## Context

Regression on main from trails#12073 (merged at `81a3333cb7`), found in its last review after the fix had been written but
before it was pushed. `splitBlocks` in `packages/tse-compiler/lib/emit-js.ts` cuts a `<% %>` tag at the first newline that
`statementEnds` reports after a closing bracket, and `emitNode` puts a `;` after the cut. The cut does not know that a
statement is unfinished. No helper call is needed, and it happens with `async: false` too. No tracked `.tse` file is
affected. With T as `times(1, () => { %>x<% })`:

- `<% let z = 0; if (yes) { %>a<% } else\n z = 2 %><%= z %>` renders `a2`, and should render `a0`. No error.
- `<% T; if (no)\n ++z %>` runs `++z`. No error.
- `<% T; do\n z++\n while (z < 3) %>` never ends, so the render hangs.
- `` `${T} a\n b` `` renders `T a; \n b`.
- A line that ends in `await`, `new`, `void`, `typeof` or `const` is a `SyntaxError`.

Also from trails#12073: a block call in a template literal inside another call's argument, ``<% const h = raw(`${T}`) %>``,
is a `SyntaxError`, because `codeMask` does not count an unclosed `${` as an open bracket.

Rails emits a tag's code as written: `vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`
(`add_code` -> `super`).

Converged shape: a newline cut adds no `;` and is skipped after `else`, `do` or a control header; an unclosed `${` is an open
bracket; the rest of a template literal, where a tag resumes one, is its own verbatim node.

The patch below does this and applies to `81a3333cb7`. With it: the tse-compiler, trails-tsc plugin and actionview template
tests, typecheck, eslint and the examples typecheck pass. About 24,500 generated templates were checked against the same code
run as plain JavaScript, and every one that differs from main before trails#12073 is right, except the nested class of
`tse-scanner-reads-three-rare-type-and-class-forms`. It was not reviewed. It is about 100 lines.

```diff
diff --git a/packages/tse-compiler/lib/emit-js.ts b/packages/tse-compiler/lib/emit-js.ts
index 9c0fbd612d..36023f9de6 100644
--- a/packages/tse-compiler/lib/emit-js.ts
+++ b/packages/tse-compiler/lib/emit-js.ts
@@ -149,6 +149,7 @@ function codeMask(
   const starts: number[] = [];
   const mask = new Array<boolean>(code.length).fill(false);
   const templateDepths: number[] = [];
+  const templateBraces: number[] = [];
   let inTemplate = false;
   let depth = 0;
   let prev = "";
@@ -166,6 +167,7 @@ function codeMask(
         i++;
       } else if (ch === "$" && next === "{") {
         templateDepths.push(depth);
+        templateBraces.push(i + 1);
         inTemplate = false;
         prev = "{";
         i += 2;
@@ -178,6 +180,7 @@ function codeMask(
       i++;
     } else if (ch === "}" && templateDepths[templateDepths.length - 1] === depth) {
       templateDepths.pop();
+      templateBraces.pop();
       inTemplate = true;
       i++;
     } else if (ch === '"' || ch === "'") {
@@ -211,6 +214,7 @@ function codeMask(
       i++;
     }
   }
+  for (const brace of templateBraces) mask[brace] = true;
   return mask;
 }

@@ -422,7 +426,7 @@ function awaitedCall(
 }

 const CONTINUES_AFTER_RE =
-  /(?:^|[^+])\+$|(?:^|[^-])-$|(?:^|[^\w$)\]])!$|[*/%&|^=<>~?:,.([{]$|(?<![\w$.])(?:extends|implements)$/;
+  /(?:^|[^+])\+$|(?:^|[^-])-$|(?:^|[^\w$)\]])!$|[*/%&|^=<>~?:,.([{]$|(?<![\w$.])(?:typeof|instanceof|in|of|new|delete|void|throw|case|yield|await|extends|implements)$/;
 const CONTINUES_BEFORE_RE =
   /^(?:[*/%&|^=<>?:,.()[\]{}`]|\+(?!\+)|-(?!-)|!=|(?:in|instanceof|extends|implements)\b)/;

@@ -532,8 +536,39 @@ function closedBrackets(value: string, mask: boolean[]): Map<number, number> {
   return closed;
 }

+const LITERAL_RE = /^\}(?:\\[\s\S]|\$(?!\{)|[^`\\$])*(?:`|\$\{)/;
+
+function* splitLiterals(nodes: TseNode[]): Generator<TseNode> {
+  const open: boolean[] = [];
+  for (const node of nodes) {
+    let rest = node;
+    for (let i = 0, mask = codeMask(node.value); i < rest.value.length; i++) {
+      const ch = rest.value[i];
+      if (node.kind === "text" || !mask[i] || !/[{}]/.test(ch)) continue;
+      if (ch === "{") open.push(node.kind === "code" && rest.value[i - 1] === "$" && !mask[i - 1]);
+      else if (open.pop() === true) {
+        const literal = LITERAL_RE.exec(rest.value.slice(i))?.[0] ?? "}";
+        yield { ...slicedNode(rest, 0, i), kind: "code", continues: true };
+        const tail = slicedNode(rest, i + literal.length);
+        const continues = literal.endsWith("{") || tail.value.trim() !== "";
+        yield {
+          ...slicedNode(rest, i, i + literal.length),
+          kind: "code",
+          continues,
+          literal: true,
+        };
+        if (literal.endsWith("{")) open.push(true);
+        rest = tail;
+        mask = codeMask(rest.value);
+        i = -1;
+      }
+    }
+    if (rest === node || rest.value.trim() !== "") yield rest;
+  }
+}
+
 function splitBlocks(node: TseNode): TseNode[] {
-  if (node.kind === "text") return [node];
+  if (node.kind === "text" || ("literal" in node && node.literal)) return [node];
   if (node.kind !== "code") return splitBlockExpr(node);
   const { value } = node;
   const { mask, comments, closed, opened, code } = scanned(value);
@@ -564,13 +599,14 @@ function splitBlocks(node: TseNode): TseNode[] {
       const length = statementAfterClose(text.slice(i + 1), ch === "}");
       if (length !== -1) cut(i + 1 + length);
     } else if (ch === "\n" && hasClosed && ends.has(i)) {
+      const before = value.slice(0, i);
+      if (separatorAfter(before) !== "") cut(i);
       hasClosed = false;
-      cut(i);
     }
   }
   return cuts.map((start, i) => ({
     ...slicedNode(node, start, cuts[i + 1]),
-    continues: value[cuts[i + 1]] === "}",
+    continues: cuts[i + 1] === undefined ? node.continues : /[}\n]/.test(value[cuts[i + 1]]),
   }));
 }

@@ -660,9 +696,6 @@ function typeArgumentsStart(
   return null;
 }

-const OPERAND_KEYWORD_RE =
-  /(?<![\w$.])(?:return|typeof|instanceof|in|of|delete|void|throw|case|yield|await|extends)$/;
-
 function isOperandNext(code: string, opened: Map<number, number>): boolean {
   const head = code.trimEnd();
   if (head.endsWith(":")) {
@@ -679,7 +712,10 @@ function isOperandNext(code: string, opened: Map<number, number>): boolean {
     const cast = typeArgumentsStart(head, head.length - 1, /$/, /^(?:;|&&|\|\|)/);
     return cast === null || isOperandNext(head.slice(0, cast), opened);
   }
-  return /[^>{]$/.test(head) && (CONTINUES_AFTER_RE.test(head) || OPERAND_KEYWORD_RE.test(head));
+  return (
+    /(?:[^>{]|§\{)$/.test(head) &&
+    (CONTINUES_AFTER_RE.test(head) || /(?<![\w$.])return$/.test(head))
+  );
 }

 function classStart(code: string, opened: Map<number, number>, brace: number): number | null {
@@ -708,6 +744,7 @@ function opensFunction(
   brace: number,
 ): "sync" | "async" | null {
   const head = code.slice(0, brace).trimEnd();
+  if (/[§$]$/.test(code.slice(0, brace))) return null;
   if (head.endsWith("=>") || classStart(code, opened, brace) !== null) return "sync";
   let close = head.length - 1;
   if (head[close] !== ")") {
@@ -977,7 +1014,7 @@ export function* emitSteps(
   bufvar: string,
   async: boolean | undefined,
 ): Generator<EmitStep> {
-  const split = nodes.flatMap(splitBlocks);
+  const split = [...splitLiterals(nodes)].flatMap(splitBlocks);
   const steps = [...stepsOf(split, bufvar, async, "")];
   const usesCalls = steps.some(({ node }) =>
     [OPEN_AWAITED_CALL, OPEN_THENABLE_CALL].some((open) => node.value.includes(open)),
@@ -1006,6 +1043,7 @@ function* stepsOf(
   const markedDepths: number[] = [];
   const brackets: Bracket[] = [];
   const answers: number[] = [];
+  let isSync = false;
   const scope = (): string => [innerDepths, forEachs, functionDepths].map((s) => s.length).join();
   const awaitsHere = (): Awaits =>
     async === true &&
@@ -1021,7 +1059,7 @@ function* stepsOf(
     const text = withoutComments(value);
     const starts = new Set([...(calls?.callees.values() ?? [])].map(({ start }) => start));
     let chained: [at: number, code: string] | null = null;
-    let answered: number | null = null;
+    let answered = answers.at(-1) === brackets.length - 1 ? statementEnd(value, 0) : null;
     let settles: [at: number, bracket: Bracket] | null = null;
     const [open, close] =
       awaits === "thenable"
@@ -1092,11 +1130,26 @@ function* stepsOf(
   };
   const awaitedCode = (node: TseNode, awaits: Awaits, index: number): TseNode => {
     if (node.kind !== "code") return node;
+    if (node.literal) {
+      brackets.pop();
+      braceDepth--;
+      closeFunctions();
+      const isAnswer = !node.continues && answers.at(-1) === brackets.length - 1;
+      if (isAnswer) brackets.length = answers.pop()!;
+      if (!node.value.endsWith("{")) return isAnswer ? { ...node, value: `${node.value})` } : node;
+      braceDepth++;
+      if (brackets.length > 0) bracketed("{");
+      return node;
+    }
+    const previous = nodes[index - 1];
+    const resumes = previous?.kind === "code" && previous.literal === true;
+    const isOperand = resumes && previous.value.endsWith("{");
     const original = node.value;
     const closes = withoutComments(original).trimStart().startsWith("}");
     const forEach = forEachs[forEachs.length - 1];
     const closesForEach = closes && braceDepth === forEach?.depth;
     const closesMark = closes && braceDepth === markedDepths[markedDepths.length - 1];
+    if (!resumes) isSync = closesMark;
     if (closesMark) {
       markedDepths.pop();
       const brace = withoutComments(node.value).indexOf("}") + 1;
@@ -1110,20 +1163,21 @@ function* stepsOf(
     }
     braceDepth += netBraceDepth(original);
     closeFunctions();
-    const count = (): void => {
-      if (brackets.length > 0) bracketed(original);
-    };
     if (closesForEach) {
-      count();
+      if (brackets.length > 0) bracketed(original);
       forEachs.pop();
       return { ...node, value: forEachClose(node.value, forEachs.length, forEach.awaits) };
     }
-    if (bodies.at(-1)?.scope === scope()) {
-      const [value, isOpen] = assignedAnswers(node.value);
-      if (isOpen) answers.push(brackets.length);
-      node = { ...node, value };
-    }
-    const [leading, last] = awaitedStatements(node.value, awaits);
+    const isBody = bodies.at(-1)?.scope === scope();
+    const [answer, isOpen] = isBody ? assignedAnswers(node.value) : [node.value, false];
+    node = { ...node, value: answer };
+    const [before, last] = awaitedStatements(node.value, isOperand ? false : awaits);
+    const isTracked = !closesMark && brackets.length > 0;
+    const leading = isTracked ? bracketed(before) : before;
+    if (isOpen) answers.push(brackets.length);
+    const count = (): void => {
+      if (brackets.length > 0) bracketed(isTracked ? last : original);
+    };
     const withLast = (value: string): TseNode => ({ ...node, value: leading + value });
     const value = last.trimEnd();
     if (!FUNCTION_BLOCK_RE.test(value)) {
@@ -1134,7 +1188,7 @@ function* stepsOf(
         return withLast(value + declare);
       }
       if (brackets.length === 0) return withLast(last);
-      if (!closesMark) return { ...node, value: bracketed(leading + last) };
+      if (!closesMark) return withLast(bracketed(last));
       count();
       return withLast(last);
     }
@@ -1160,8 +1214,9 @@ function* stepsOf(
     for (const reader of calls.readers) calls.callees.delete(reader);
     if (awaits === false || calls.sync) calls.callees.clear();
     const functions = openFunctions(original);
-    if (!closesMark && (brackets.length > 0 || calls.callees.size > 0)) {
-      const separator = calls.callees.size > 0 && calls.isStatement ? separatorAfter(leading) : "";
+    if (!isSync && (brackets.length > 0 || calls.callees.size > 0)) {
+      const separator =
+        calls.callees.size > 0 && calls.isStatement && !isOperand ? separatorAfter(before) : "";
       const [block, awaited] = awaitedBlock(value, awaits, calls);
       if (awaited) bodies.push({ depth: braceDepth, scope: scope() });
       else functionDepths.push(...functions.map((f) => ({ ...f, depth: braceDepth - f.depth })));
diff --git a/packages/tse-compiler/lib/parser.ts b/packages/tse-compiler/lib/parser.ts
index bf7613385a..6e9bef7b59 100644
--- a/packages/tse-compiler/lib/parser.ts
+++ b/packages/tse-compiler/lib/parser.ts
@@ -2,7 +2,14 @@ import { tokenize, TseSyntaxError } from "./lexer.js";

 export type TseNode =
   | { kind: "text"; value: string; srcLine: number }
-  | { kind: "code"; value: string; srcLine: number; srcCol?: number; continues?: boolean }
+  | {
+      kind: "code";
+      value: string;
+      srcLine: number;
+      srcCol?: number;
+      continues?: boolean;
+      literal?: boolean;
+    }
   | { kind: "expr"; value: string; srcLine: number; srcCol?: number }
   | { kind: "blockExpr"; value: string; srcLine: number; srcCol?: number; raw?: boolean }
   | { kind: "rawExpr"; value: string; srcLine: number; srcCol?: number };
diff --git a/packages/tse-compiler/test/emit-js.trails.test.ts b/packages/tse-compiler/test/emit-js.trails.test.ts
index f00aeb874c..372a617ee6 100644
--- a/packages/tse-compiler/test/emit-js.trails.test.ts
+++ b/packages/tse-compiler/test/emit-js.trails.test.ts
@@ -520,6 +520,13 @@ describe("a block call inside a larger expression", () => {
     [`<% const h = ${T}.length\n ${T} %><%= h %>`, "xx1"],
     [`<% const h = ${T} ? 1 : 2\n ${T} %><%= h %>`, "xx1"],
     [`<% const h = ${T}.length\n while (no)\n ${T} %><%= h %>`, "x1"],
+    ["<% let z = 0; if (yes) { %>a<% } else\n z = 2 %><%= z %>", "a0"],
+    [`<% let z = 0; ${T}; if (no)\n ++z %><%= z %>`, "x0"],
+    [`<% let z = 0; ${T}; do\n z++\n while (z < 3) %><%= z %>`, "x3"],
+    [`<% let z = 0; ${T}; z = await\n ${T} %><%= z %>`, "xxT"],
+    [`<% const h = raw(\`<\${${T}} a\n b, \${${T}} (c>\`) %><%= h %>`, "xx<T a\n b, T (c>"],
+    [`<% const h = val(() => { %>k<% return \`\${${T}}\` }) %><%= h %>`, "kxT"],
+    [`<% const g = (a) => raw(\`\${${T}} \${${T}}\`); %><%= g(1) %>`, "xxT T"],
     [`<% atimes(1, ${X}).catch(done)\n atimes(1, ${X}) %>`, "xx"],
     [`<% class K\n extends Foo { p = ${T} } %><%= new K().p %>`, "xT"],
     [`<% class K<A> extends\n Foo\n implements\n C { p = ${T} } %><%= new K().p %>`, "xT"],
@@ -564,6 +571,7 @@ describe("a block call inside a larger expression", () => {
     ],
     [`<% const o = { async m(): Promise<any> { return atimes(2, ${L}) } }; %><% o.m() %>`, "01"],
     ["<%= li(() => { /* c */ %>q<% }) %>", "qL"],
+    ["<%= li(() => { // c\n %>q<% }) %>", "qL"],
     ["<%== li(() => { /* c */ %>q<% }) %>", "qL"],
     ["<%= xs.some((x) => { %>.<% return x > 9 }) %>", "...false"],
     ["<%== xs.map((x) => { %>.<% return x + 1 }) %>", "...2,3,4"],
@@ -651,6 +659,11 @@ describe("a block call inside a larger expression", () => {
     expect(some).not.toContain("_tseP");
   });

+  it("keeps an unfinished statement whole in a synchronous render", () => {
+    const { code } = compileJs("<% if (yes) { %>a<% } else\n z = 2 %>", { async: false });
+    expect(code).toMatch(/\} else\n z = 2/);
+  });
+
   it("appends a raw block tag's value unescaped", async () => {
     expect(await run("<%== li(() => { %>q<% }) %>END", locals)).toBe("qLEND");
     for (const async of [true, false]) {
```

## Acceptance criteria

- Each form above renders what the same code gives as plain JavaScript, with a test in
  `packages/tse-compiler/test/emit-js.trails.test.ts`, one of them with `async: false`.
- `<% const h = times(1, X) ? 1 : 2\n times(1, X) %>` and the other two-statement forms tested there still render both blocks.
