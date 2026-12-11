# Academic PDF-to-TTS Denoising Benchmark

An open-source, zero-dependency benchmark suite for testing how cleanly text-to-speech (TTS) pipelines strip non-spoken clutter from **2-column academic PDFs** (arXiv, IEEE, PubMed, Nature, and legal briefs) before neural voice synthesis.

> **Try it live in your browser (100% client-side, zero uploads):** [Free Academic PDF TTS Cleaner](https://purereadai.com/tools/academic-pdf-tts-cleaner)  
> **Need 100% offline 44.1 kHz neural narration on iPhone/iPad?** [PureRead AI: Offline Voice on the iOS App Store](https://apps.apple.com/us/app/pureread-ai-offline-voice/id6842443230)

---

## Why Standard PDF Text-to-Speech Fails on Research Papers

When you drop a typical 2-column arXiv or PubMed PDF into standard screen readers or generic TTS apps, raw stream extraction causes 7 jarring listening bugs:

1. **Rotated arXiv margin watermarks** read aloud verbatim (`arXiv colon two four zero five...`)
2. **Repeating running headers & page numbers** interrupting mid-sentence (`Preprint. Under review. Page 4.`)
3. **Inline numeric & author-year citations** breaking comprehension (`[12–15]`, `(Vaswani et al., 2017)`)
4. **PDF line-wrap hyphen splits** (`cluster-\ning` pronounced as two broken words)
5. **Dense benchmark tables & figure captions** droning through columns of floats
6. **Curly apostrophe tokenizer splits** (`John’s` vs `John's` causing unnatural pauses in ONNX/phonemizer pipelines)
7. **End-of-paper References / Bibliography** reading 20 minutes of DOIs and author initials

---

## Benchmark Suite (`12/12` Reference Cases)

Run the included zero-dependency Node.js reference cleaner and benchmark evaluator locally:

```bash
node evaluate.mjs
```

| Category | Test Case ID | What It Verifies |
| :--- | :--- | :--- |
| Watermark | `arxiv_watermark_strip` | Removes `arXiv:YYMM.NNNNN [cs.CL]` headers |
| Header/Footer | `running_header_page_num`, `ieee_copyright_footer` | Strips repeating headers, `Page N`, and IEEE copyright footers |
| Citations | `numeric_bracket_citations`, `author_year_citations` | Removes `[1, 2, 12-15]` & `(Author et al., YYYY)` cleanly |
| Hyphenation | `line_wrap_hyphen_repair` | Rejoins line-wrapped words (`cluster-\ning` → `clustering`) |
| Tables & Captions | `dense_numeric_table_skip`, `pubmed_figure_caption_skip` | Skips pipe/numeric tables & `Fig. N.` captions |
| References | `references_section_cutoff` | Stops cleanly before `References` / `Bibliography` |
| URLs & Punctuation | `doi_url_cleanup`, `curly_apostrophe_normalization`, `whitespace_collapse` | Strips DOI URLs & normalizes curly quotes before TTS tokenization |

---

## Related Open Tools & Offline iOS Reader

- **Free Zero-Upload Browser PDF Cleaner (arXiv / PubMed / IEEE):** https://purereadai.com/tools/academic-pdf-tts-cleaner
- **Free Browser EPUB Audiobook Length Calculator:** https://purereadai.com/tools/epub-audiobook-length-calculator
- **2026 Offline iOS TTS Comparison (18 Apps):** https://purereadai.com/vs
- **PureRead AI (iOS 17+ — 100% Offline 44.1 kHz Supertonic 3 + Geometric 2-Column PDF Clean Mode + `.m4a` Export):** https://apps.apple.com/us/app/pureread-ai-offline-voice/id6842443230

## License

MIT — contributions of tricky anonymized LaTeX/PubMed/IEEE edge cases via PRs are welcome!
