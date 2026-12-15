// Rebuild the copyable TSX examples from the first live variant of every spec.
// No app or browser globals are evaluated. Each snippet is checked independently
// in a virtual sibling file, matching the folder layout used by the download.
import assert from "node:assert/strict"
import { readdirSync, writeFileSync } from "node:fs"
import { basename, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { format } from "prettier"
import ts from "typescript"

const root = fileURLToPath(new URL(".", import.meta.url))
const specs = readdirSync(root)
  .filter((name) => name.endsWith("-spec.tsx"))
  .map((name) => resolve(root, name))
const options = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  skipLibCheck: true,
  noEmit: true,
  types: [],
}
const program = ts.createProgram(specs, {
  ...options,
  noLib: true,
  noResolve: true,
})
const checker = program.getTypeChecker()

function dependencies(source, expression) {
  const statements = new Set()
  const imports = new Set()
  const datasets = new Set()
  function visit(node) {
    if (ts.isIdentifier(node)) {
      const symbol =
        ts.isShorthandPropertyAssignment(node.parent) &&
        node.parent.name === node
          ? checker.getShorthandAssignmentValueSymbol(node.parent)
          : checker.getSymbolAtLocation(node)
      for (const declaration of symbol?.declarations ?? []) {
        if (declaration.getSourceFile() !== source) continue
        if (ts.isImportSpecifier(declaration)) {
          imports.add(declaration)
          continue
        }
        const statement = ts.isVariableDeclaration(declaration)
          ? declaration.parent.parent
          : declaration
        if (statement.parent !== source || statements.has(statement)) continue
        if (
          (ts.isVariableStatement(statement) ||
            ts.isTypeAliasDeclaration(statement)) &&
          statement.modifiers?.some(
            (m) => m.kind === ts.SyntaxKind.ExportKeyword
          )
        ) {
          datasets.add(
            (ts.isTypeAliasDeclaration(statement) ? "type " : "") +
              declaration.name.text
          )
          continue
        }
        statements.add(statement)
        visit(statement)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(expression)
  const lines = source.statements.flatMap((statement) => {
    if (statements.has(statement))
      return [statement.getText(source).replace(/^export /, "")]
    if (!ts.isImportDeclaration(statement)) return []
    const clause = statement.importClause
    const names = clause?.namedBindings?.elements?.filter((item) =>
      imports.has(item)
    )
    if (!names?.length) return []
    const path = statement.moduleSpecifier.text.replace(/^\.\//, "./artifact/")
    return [
      `import ${clause.isTypeOnly ? "type " : ""}{ ${names.map((name) => name.getText(source)).join(", ")} } from "${path}"`,
    ]
  })
  if (datasets.size)
    lines.unshift(
      `import { ${[...datasets].join(", ")} } from "./artifact/${basename(source.fileName, ".tsx")}"`
    )
  return lines
}

const usage = {}
for (const path of specs) {
  const source = program.getSourceFile(path)
  const spec = source.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => statement.declarationList.declarations)
    .find((decl) => decl.name.getText(source).endsWith("Specs"))
  assert(spec, `No spec collection in ${path}`)
  const entries = ts.isSatisfiesExpression(spec.initializer)
    ? spec.initializer.expression
    : spec.initializer
  for (const property of entries.properties) {
    const name = property.name.text
    assert(!Object.hasOwn(usage, name), `Duplicate entry: ${name}`)
    const body = property.initializer
    const variants = ts.isCallExpression(body)
      ? body.arguments[1]
      : body.properties.find((p) => p.name.text === "variants")?.initializer
    const example = variants?.properties[0]?.initializer
    assert(example, `No example in ${name}`)
    const lines = dependencies(source, example)
    const content = ts.isParenthesizedExpression(example)
      ? example.expression
      : example
    usage[name] = await format(
      [
        '"use client"',
        'import "./artifact/artifact.css"',
        ...lines,
        `export default function Example(){return <div className="am">${content.getText(source)}</div>}`,
      ].join("\n\n"),
      { parser: "typescript", semi: false, trailingComma: "es5" }
    )
  }
}

// Avoid writing broken snippets or littering the working tree with test modules.
const virtual = new Map(
  Object.entries(usage).map(([name, tsx]) => [
    resolve(root, "..", name.replaceAll(" ", "") + ".example.tsx"),
    tsx,
  ])
)
const host = ts.createCompilerHost(options)
const readFile = host.readFile
host.readFile = (path) => virtual.get(resolve(path)) ?? readFile(path)
const examples = ts.createProgram([...virtual.keys()], options, host)
const errors = ts
  .getPreEmitDiagnostics(examples)
  .filter((error) => !error.file || virtual.has(resolve(error.file.fileName)))
if (errors.length) throw Error(ts.formatDiagnostics(errors, host))
const file = await format(
  "// Generated by usage.mjs. Edit the live examples in *-spec.tsx.\nexport const usage: Record<string,string> = " +
    JSON.stringify(usage),
  { parser: "typescript", semi: false, trailingComma: "es5" }
)
writeFileSync(resolve(root, "usage.ts"), file)
console.log("Generated and type-checked", virtual.size, "component examples.")
