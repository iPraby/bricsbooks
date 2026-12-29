#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const MASTER_INDEX_PATH = path.join(ROOT, "MASTER_INDEX.md");
const START_MARKER = "<!-- BEGIN:AUTO_SYMBOL_INDEX -->";
const END_MARKER = "<!-- END:AUTO_SYMBOL_INDEX -->";

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith(".d.ts")) {
      results.push(full);
    }
  }
  return results.sort();
}

function getLineRange(sourceFile, node) {
  const start = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1;
  const end = sourceFile.getLineAndCharacterOfPosition(node.getEnd()).line + 1;
  return start === end ? `L${start}` : `L${start}-${end}`;
}

function hasExportModifier(node) {
  return Boolean(
    ts.canHaveModifiers(node) &&
      ts.getModifiers(node)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
  );
}

function summarizeNode(name, kind) {
  if (kind === "interface" || kind === "type") return `${kind} ${name}`;
  if (kind === "component") return `React UI component`;
  if (kind === "const") return `Constant / config`;
  return `Function / helper`;
}

function extractSymbols(relPath, content) {
  const scriptKind = relPath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(relPath, content, ts.ScriptTarget.Latest, true, scriptKind);
  const rows = [];

  for (const stmt of sf.statements) {
    if (!hasExportModifier(stmt)) continue;

    if (ts.isFunctionDeclaration(stmt) && stmt.name) {
      const name = stmt.name.text;
      const kind = /^[A-Z]/.test(name) && relPath.endsWith(".tsx") ? "component" : "function";
      rows.push({ symbol: name, range: getLineRange(sf, stmt), role: summarizeNode(name, kind) });

      // Inside BricsProvider, index internal action handlers (const action = ...)
      if (relPath === "src/context/BricsContext.tsx" && name === "BricsProvider" && stmt.body) {
        for (const inner of stmt.body.statements) {
          if (ts.isVariableStatement(inner)) {
            for (const decl of inner.declarationList.declarations) {
              if (
                ts.isIdentifier(decl.name) &&
                decl.initializer &&
                (ts.isArrowFunction(decl.initializer) || ts.isFunctionExpression(decl.initializer))
              ) {
                rows.push({
                  symbol: `BricsProvider.${decl.name.text}`,
                  range: getLineRange(sf, inner),
                  role: `Context action`,
                });
              }
            }
          }
        }
      }
    } else if (ts.isInterfaceDeclaration(stmt)) {
      rows.push({
        symbol: stmt.name.text,
        range: getLineRange(sf, stmt),
        role: summarizeNode(stmt.name.text, "interface"),
      });
    } else if (ts.isTypeAliasDeclaration(stmt)) {
      rows.push({
        symbol: stmt.name.text,
        range: getLineRange(sf, stmt),
        role: summarizeNode(stmt.name.text, "type"),
      });
    } else if (ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name)) {
          rows.push({
            symbol: decl.name.text,
            range: getLineRange(sf, stmt),
            role: summarizeNode(decl.name.text, "const"),
          });
        }
      }
    }
  }

  // Extract JSX {/* TAB ... */} / {/* CITIZEN SPACE ... */} markers in modules
  if (relPath.startsWith("src/components/modules/")) {
    const lines = content.split("\n");
    lines.forEach((line, idx) => {
      const m = line.match(/\{\/\*\s*((?:TAB\s+\d+|CITIZEN SPACE)[^*]*)\*\/\}/);
      if (m) {
        rows.push({
          symbol: `[UI] ${m[1].trim()}`,
          range: `L${idx + 1}`,
          role: `Module tab section`,
        });
      }
    });
  }

  return rows;
}

function buildAutoIndex() {
  const files = walkFiles(SRC_DIR);
  const out = [START_MARKER, ""];

  for (const abs of files) {
    const rel = path.relative(ROOT, abs).replace(/\\/g, "/");
    const content = fs.readFileSync(abs, "utf8");
    const totalLines = content.split("\n").length;
    const rows = extractSymbols(rel, content);
    if (rows.length === 0) continue;

    out.push(`### \`${rel}\` (${totalLines} lines)`);
    out.push(`| Symbol / Section | Lines | Role |`);
    out.push(`| --- | --- | --- |`);
    for (const r of rows) {
      out.push(`| \`${r.symbol}\` | \`${r.range}\` | ${r.role} |`);
    }
    out.push("");
  }

  out.push(END_MARKER);
  return out.join("\n");
}

if (!fs.existsSync(MASTER_INDEX_PATH)) {
  console.error("MASTER_INDEX.md not found at repo root.");
  process.exit(1);
}

const existing = fs.readFileSync(MASTER_INDEX_PATH, "utf8");
const startIdx = existing.indexOf(START_MARKER);
const endIdx = existing.indexOf(END_MARKER);

if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
  console.error(`Missing ${START_MARKER} / ${END_MARKER} markers in MASTER_INDEX.md.`);
  process.exit(1);
}

const generated = buildAutoIndex();
const updated =
  existing.slice(0, startIdx) +
  generated +
  existing.slice(endIdx + END_MARKER.length);

fs.writeFileSync(MASTER_INDEX_PATH, updated, "utf8");
console.log("Updated AUTO_SYMBOL_INDEX in MASTER_INDEX.md");
