# Repository Guidelines

Homa is a portfolio and landing site for a fictional photography and videography studio focused on weddings. The repository currently contains one web app and has no separate backend.

## Project Structure

- Keep each application in its own directory under `apps/`.
- `apps/homa-web/` contains the Next.js app, which uses shadcn/ui and Tailwind CSS. Read its [app instructions](apps/homa-web/AGENTS.md) before changing it.
- Follow each application's framework conventions. Group related code by feature where the framework allows.

## Local Development

See the [root README](README.md) for prerequisites and commands. Run the web app's scripts from `apps/homa-web/`. When setup changes, update the README with the working directory, commands, and how to confirm startup. Verify changed setup instructions from a clean checkout.

## Coding Style and Naming

Use the application's configured formatter and linter. Choose names that describe behavior and keep unrelated formatting changes out of feature patches.

## Testing

When an application has a test runner, follow its discovery conventions and name tests after the behavior they verify. For bug fixes, add a regression test when the behavior can be reproduced with the available tooling.

## Commits and Pull Requests

Use short, imperative commit subjects such as `Add local setup instructions`. Keep each commit focused on one change. In pull requests, explain the motivation, link related issues, and list the checks you ran and their results. Include screenshots for visible changes. If a check could not run, explain why.
