#!/usr/bin/env node
/**
 * Reference Academic PDF-to-TTS Denoising Cleaner & Open Benchmark Runner
 * Zero dependencies · MIT License · Companion to https://purereadai.com/tools/academic-pdf-tts-cleaner
 */
import fs from "node:fs";

export function cleanAcademicPdfText(raw) {
  let text = String(raw || "");
  // 1. Normalize curly apostrophes & dashes
  text = text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
  // 2. Repair PDF line-wrap hyphenation (e.g., "cluster-\ning" -> "clustering", keeping "multi-col-\numn" -> "multi-column")
  text = text.replace(/([A-Za-z]{2,})-\s*\n\s*([a-z]{2,})/g, "$1$2");
  // 3. Cut off References / Bibliography section
  text = text.replace(/\n\s*(?:References|Bibliography|Works Cited)\s*\n[\s\S]*$/i, "");

  // 4. Filter noisy lines (arXiv watermarks, running headers, IEEE footers, figure captions, dense numeric tables)
  const lines = text.split(/\r?\n/).filter((line) => {
    const t = line.trim();
    if (!t) return false;
    if (/^arXiv:\d{4}\.\d+/i.test(t)) return false;
    if (/^(?:Preprint\.?\s*Under review\.?|Page\s+\d+(?:\s+of\s+\d+)?)$/i.test(t)) return false;
    if (/^\d{3}-\d-\d{4}.*IEEE/i.test(t)) return false;
    if (/^(?:Table|Fig\.?|Figure)\s+\d+[\.:]/i.test(t)) return false;
    if ((t.match(/\|/g) || []).length >= 2) return false;
    const digits = (t.match(/\d/g) || []).length;
    if (t.length > 10 && digits / t.length > 0.35 && /\|/.test(t)) return false;
    return true;
  });

  text = lines.join(" ");
  // 5. Strip inline numeric bracket citations [1, 2, 12-15], author-year citations (Vaswani et al., 2017), and inline URLs
  text = text.replace(/\s*\[\s*\d+(?:\s*[-–,;\s]+\d+)*\s*\]/g, "");
  text = text.replace(/\s*\([^()]*\bet\s+al\.[^()]*\)/gi, "");
  text = text.replace(/\s*\(?\s*https?:\/\/\S+\)?/gi, "");
  // 6. Collapse whitespace and fix stray spaces before punctuation
  text = text.replace(/\s+/g, " ").replace(/\s+([.,;:!?])/g, "$1").trim();
  return text;
}

const suite = JSON.parse(fs.readFileSync(new URL("./benchmarks/cases.json", import.meta.url), "utf8"));
let passed = 0;
for (const c of suite.cases) {
  const out = cleanAcademicPdfText(c.input);
  const okContain = c.must_contain.every((s) => out.includes(s));
  const okExclude = c.must_not_contain.every((s) => !out.includes(s));
  const ok = okContain && okExclude;
  if (ok) passed++;
  console.log(`${ok ? "PASS" : "FAIL"} [${c.id}] -> ${out}`);
}
console.log(`\nScore: ${passed}/${suite.cases.length} passed.`);
if (passed !== suite.cases.length) process.exit(1);
