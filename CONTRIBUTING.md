# Contributing to FossTrail

Anyone can propose a task, test a switch or review evidence. No credentials or coding experience required.

## Start with one task

- **Suggest a tool or gap.** Search the repository's Issues first. Open an issue or use **Give feedback** on the site. Name both apps, the task you need, what would count as success and any relevant project documentation. For a new alternative, include its official site and license link.
- **Claim a test.** Comment on the issue with the check and setup you plan to try. Open an issue if needed. Claims help coordinate work. A second independent tester is always welcome.
- **Report a result.** Open **How to test** and choose **Report privately** for private feedback. For public discussion, post a sanitized issue. Include the check link, test date, app and plugin versions, operating system, steps, expected outcome, actual outcome and any workaround.

Use software you have permission to test. Create a small fictional example from scratch. **Never send user files, screenshots of private work, credentials or identifying details.** Describe how to recreate the example in words. Only authorized maintainers may review private submissions. Ask permission before quoting or crediting a reporter. Keep public summaries anonymous.

## Review a claim

Check the original source and state which version or transfer method it covers. Disclose affiliations. Recreate the example yourself and record your observations before comparing results. A second person must repeat the steps independently before we describe a result as reproduced.

**Documented** means a project describes a method. **Check first** flags uncertainty or variation. **Known gap** requires evidence of a specific limitation. A failed attempt alone is insufficient. When results differ, preserve both setups, isolate one difference at a time and keep the uncertain case under **Check first**.

## Public evidence and moderation

On a check, select **Share a test**. Run the steps with a fictional example, prepare a draft and review it on GitHub. A new issue is a submission. Signing in is only necessary to post publicly. Anyone can send private feedback using **How to test → Report privately**. Keep those reports private.

### Review a submission

1. Inspect the public issue. Verify the issue author, date, OS, exact replacement build, input, steps, expected and observed outputs. Look for conflicts of interest. Reject claims copied from another issue or unsupported by a reproducible example.
2. Compare the source setup and steps with the test and other public evidence. Only combine comparable trials by independent contributors. Ask for clarification when uncertain. Include credible failures and workarounds too.
3. Propose one entry in the reports array in [reports.json](reports.json) via pull request. Use the following fields. Never insert report prose, private information, HTML or third-party URLs.

| Field | Required value |
| --- | --- |
| check | Stable task identifier from the report URL |
| revision | Current integer task revision, initially 1 |
| issue | Positive integer number of the unique public FossTrail issue |
| tester | GitHub username of the issue author, without @ |
| os | macOS, Windows or Linux |
| version | Exact version of the open replacement, with at least one digit |
| date | Test date in YYYY-MM-DD format |
| outcome | Worked, Needed changes or Blocked |

4. Run the test suite, inspect the diff and request independent review. Once the update is merged, the production site retrieves this one data file from the main branch through Netlify. A cached result may take time to update. Keep the static snapshot aligned when publishing new builds.
5. The newest report from each account counts once per task, OS and version. Two independent matching successes within 180 days earn **Community verified** for that exact setup. Conflicts suspend verification. Reproduced failures, mixed outcomes and expired results have separate labels. Badges never apply to untested features. If the test changes materially, increment its revision and retire previous entries in the same release. Git history preserves earlier evidence.

## Adding a comparison

Propose a real everyday workflow with a free desktop edition, a working official download, a short trial on sample data and at least one reason to keep the original. Broad category overlap is insufficient. Avoid hosted AI service stand-ins and managed infrastructure comparisons.

Use stable IDs. Add the check, project-specific setup steps, license, limitations, pricing source and scanner aliases. Check any optional package identifier against its listing, including publisher and platform. Avoid shell scripts, elevated privileges and silent install flags. If a plan price is uncertain, leave the amount blank and link the vendor. Update catalog count tests intentionally.

## Send a patch

Fork the repository and make one focused change. From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000`.

- Add tasks in [checks.js](checks.js). Append tasks so existing links and saved plans keep their meaning. Cite the source and include an observable final step.
- Edit [guides.js](guides.js) for guides and [app.js](app.js) for the interface. Test keyboard navigation, mobile layout and an existing shared link.
- Keep [scan.js](scan.js) local. Test the sample and an unsupported file. Confirm that selecting a file sends no network request.

Describe your change and tests in the pull request. Submit only material you can share under the MIT license.

## Decisions and appeals

During beta, maintainers decide what merges and explain contested decisions publicly. Request reconsideration on the issue with new evidence or a specific concern. Ask another uninvolved contributor to review. Nobody should approve their own disputed claim.

After contributing a documented check and independently reproducing another, you can open an issue requesting reviewer status. Link both examples. Maintainers will explain the decision. Reviewers can recommend changes without merge access. Once several regular reviewers participate, the next step is an open proposal for rotating maintainers and a community vote on the rules. These arrangements are still proposals.
