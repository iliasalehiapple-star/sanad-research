# Sanad — سند

A local-first Arabic and Persian text research tool for researchers in Islamic jurisprudence, philosophy, and related humanities. **Early prototype (v0.2)**.

## Run
Open `index.html` in a modern browser. No installation, account, API key, or network calls are required. Alternatively serve this directory locally (`python -m http.server 8000`) and visit localhost:8000.

## Features
- Import UTF-8 text files or paste text, along with a source title and manually supplied edition/page reference.
- Filter by source and search exact normalized phrases or all words on a single line, handling common Arabic and Persian character variants and diacritics.
- Preserve original quotations, their source metadata and line numbers.
- Record research notes; export them as CSV or save and restore a JSON backup.
- Browser-local storage; documents are not uploaded to a remote service.

## Limitations
This is keyword search, not AI or a legal/religious reasoning engine. It does not retrieve books, verify citations, parse scanned PDFs or identify page boundaries automatically. Results are line-based; they may miss phrases split over lines. Browser storage has capacity limits and may be cleared. Backup restoration replaces the current local collection after confirmation. Import only texts you are authorized to use. The example text is original instructional material, not quotations from a scholarly work.

## Tests
Run `node --test tests/engine.test.js` with Node.js 18+.

## Roadmap
- Support better large-document storage.
- Add source-aware page markers and across-line search.
- Improve accessibility and scholarly citation export.
- Evaluate normalization with public-domain and user-authorized texts.
- Future optional AI features may include retrieval-grounded summaries, subject to source accuracy and privacy controls.

## Contributions
Open an issue for reproducible bugs, improvements or language support. Include a small, authorized example text and expected behavior. Avoid submitting private or copyrighted source texts without permission.

## License
MIT, see LICENSE.

## فارسی
سند، ابزار متن‌باز جست‌وجوی لفظی و ثبت ارجاعات برای پژوهش فارسی و عربی است. متن منابع را به‌صورت فایل متنی یا دستی وارد کنید. نرم‌افزار روی مرورگر اجرا می‌شود و متن شما را به سرور ارسال نمی‌کند. این نسخه اولیه است و جایگزین بررسی علمی منابع یا استنباط فقهی نیست.
