# Repository Guidelines

Homa is an empty workspace with no configured toolchain or Git history. Use the conventions below as starting points. Update this guide when the first implementation establishes project-specific practices.

## Project Structure

Follow the chosen framework's standard layout. If it leaves the layout open, use `src/` for application code, `tests/` for automated tests, and `assets/` for static resources. Create each directory when it has content. Group related code by feature and mirror those groups in the test suite.

## Local Development

No build, run, or test commands are configured yet. When introducing the toolchain, add a root `README.md` with prerequisites and copyable commands for installing dependencies, starting the application, building it, and running tests. State which directory to run each command from and how to confirm startup succeeded. Verify the instructions from a clean checkout.

## Coding Style and Naming

Use the language's standard indentation and naming conventions. Configure a formatter and linter alongside the first source files, and document how to run both. Choose names that describe behavior, such as `parseDate` for a date parser. Keep unrelated formatting changes out of feature patches.

## Testing

No test framework or coverage threshold is configured. Use the selected test runner's discovery pattern for filenames. Name each test after the behavior it verifies, such as `rejects an empty date`. For bug fixes, reproduce the failure in a test before applying the fix.

## Commits and Pull Requests

Use short, imperative commit subjects such as `Add local setup instructions`. Keep each commit focused on one change. In pull requests, explain the motivation, link related issues, and list the checks you ran and their results. Include screenshots for visible changes. If a check could not run, explain why.
