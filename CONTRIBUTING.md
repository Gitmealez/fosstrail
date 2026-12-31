# Contributing to FossTrail

Anyone can propose a task, test a switch or review evidence. No credentials or coding experience required.

## Start with one task

- **Suggest a tool or gap.** Search the repository's Issues first. Open an issue or use **Give feedback** on the site. Name both apps, the task you need, what would count as success and any relevant project documentation. For a new alternative, include its official site and license link.
- **Claim a test.** Comment on the issue with the check and setup you plan to try. Open an issue if needed. Claims help coordinate work. A second independent tester is always welcome.
- **Report a result.** Open **How to test** and choose **Report result** for private feedback. For public discussion, post a sanitized issue. Include the check link, test date, app and plugin versions, operating system, steps, expected outcome, actual outcome and any workaround.

Use software you have permission to test. Create a small fictional example from scratch. **Never send user files, screenshots of private work, credentials or identifying details.** Describe how to recreate the example in words. Only authorized maintainers may review private submissions. Ask permission before quoting or crediting a reporter. Keep public summaries anonymous.

## Review a claim

Check the original source and state which version or transfer method it covers. Disclose affiliations. Recreate the example yourself and record your observations before comparing results. A second person must repeat the steps independently before we describe a result as reproduced.

**Documented** means a project describes a method. **Check first** flags uncertainty or variation. **Known gap** requires evidence of a specific limitation. A failed attempt alone is insufficient. When results differ, preserve both setups, isolate one difference at a time and keep the uncertain case under **Check first**.

## Adding a comparison

In checks.js, give the comparison a unique stable ID, a vendor URL, an open project URL, repository, hosting mode, one concrete example and a limitation. Follow the shape of a record with scope set to trial. Its task starts at Check first. The guide and blank bill are created from that record. Add a price to bills.js only with a plan, period, amount in US dollars and an official link. Update the dated notes if the source changes. Do not count one-time purchases as subscriptions.

## Send a patch

Fork the repository and make one focused change. From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000`.

- Add tasks in [checks.js](checks.js). Append tasks so existing links and saved plans keep their meaning. Cite the source and include an observable final step.
- Edit [guides.js](guides.js) for guides and [app.js](app.js) for the interface. Test keyboard navigation, mobile layout and an existing shared link.
- Keep [scan.js](scan.js) local. Test the sample and an unsupported file. Confirm that selecting a file sends no network request.

Describe your change and tests in the pull request. Submit only material you can share under the MIT license.

## Decisions and appeals

During beta, maintainers decide what merges and explain contested decisions publicly. Request reconsideration on the issue with new evidence or a specific concern. Ask another uninvolved contributor to review. Nobody should approve their own disputed claim.

After contributing a documented check and independently reproducing another, you can open an issue requesting reviewer status. Link both examples. Maintainers will explain the decision. Reviewers can recommend changes without merge access. Once several regular reviewers participate, the next step is an open proposal for rotating maintainers and a community vote on the rules. These arrangements are still proposals.
