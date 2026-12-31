# FossTrail

Started and maintained by Hexxed LLC.

**[Try FossTrail](https://fosstrail.netlify.app/)** · [Estimate savings](https://fosstrail.netlify.app/#savings) · [Community](https://fosstrail.netlify.app/#community) · [How to contribute](CONTRIBUTING.md)

Can you switch to open source without losing a task you depend on? Start with a subscription, find a replacement and try it on a copy of your work. This beta focuses on 18 practical desktop switches with 32 task checks. We require a concrete use case, a free desktop install and an explicit reason to keep the paid tool. The catalog is intentionally selective.

- [Install a replacement](https://fosstrail.netlify.app/#install) on macOS, Windows or Linux. Each guide names the project download, setup steps and a first test. Copyable package commands are optional and never run in the browser.
- [Test a switch](https://fosstrail.netlify.app/#community). Verification requires two independent, reviewed public reports for the same check, platform and version within 180 days. Conflicting outcomes suspend the badge. See the [evidence rules](CONTRIBUTING.md) to submit or review results.

- [Scan app names](https://fosstrail.netlify.app/#apps) from an explicitly chosen folder, dropped icons or pasted names. The scanner reads entry names only. It never opens an app or uploads your inventory. Browser support and site permissions vary. Confirm matches before adding them to Savings.
- Paste a list of app names or select them individually. See how much switching could save annually, after hosting and setup costs. Estimates stay in memory by default. Opt in to local storage to resume later, or uncheck it to remove the saved copy. Custom bills never enter a shared checklist. We prefill selected US examples and mark missing prices. Enter only recurring costs you can actually avoid. Leave out sunk purchases.
- Try the [two totals experiment](https://fosstrail.netlify.app/#demo), then open the sample workbook in your own spreadsheet apps.
- Check common risk markers in Office files in your browser. No document upload, no execution of macros. This is a lightweight compatibility check, with size limits and possible missed markers.
- Build a test plan, filter unfinished checks, export Markdown and send a link with only the check identifiers.
- Report results privately through Netlify Forms or use a public issue with a minimal example. Do not attach private files.

## Run locally

The site uses static HTML, CSS and JavaScript with no build step. Run `python3 -m http.server 8080 --bind 127.0.0.1` in this directory. Open http://127.0.0.1:8080 in a current browser. Forms require a configured Netlify deployment. The production /reviewed.json rewrite reads the curated reports file from GitHub. A static host can use the bundled reports.json snapshot without the rewrite. The production source ZIP is built separately.

## Test a change

In a disposable checkout, run `python3 fixtures.py` to regenerate the data export and local synthetic fixtures. This creates sample documents in the working directory, including invalid test packages that should stay out of the public site. Run `node test.cjs` using Node 24 or newer. These tests cover local scanning, cents and billing periods, bundle handling, CSV quoting, local storage, route rendering and search across every product. The simulated rendering target does not test actual browser layout or events. They cannot demonstrate whether two external apps behave identically.

## Open project

We want every important software capability to have an open, community-maintainable path. The beta is maintained by Hexxed LLC. Contributors can challenge a claim, improve a workflow or request a review role through our [contribution process](CONTRIBUTING.md).

Original code and catalog under [MIT](LICENSE). Third-party app names and marks belong to their owners. Each upstream project and model has its own terms. Prices reflect US plan examples checked December 30, 2026.
