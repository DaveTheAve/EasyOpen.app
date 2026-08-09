# EasyOpen.app

> Paste a heap of URLs. Receive a tasteful, browser-only launchpad. Open tabs responsibly-ish.

EasyOpen.app is a tiny Angular utility for turning newline-separated URLs into a cleaned-up list of links you can open in bulk. It does the work in your browser: no account, no server-side link collection, no mysterious dashboard that emails you at 3 a.m. asking why you have 847 tabs open.

## What it does

- Accepts one URL per line.
- Adds `https://` to scheme-less links when **Ensure protocol exists** is on.
- Keeps only absolute `http` and `https` URLs; malformed or unsupported schemes are ignored.
- Lets you preview the resulting links before opening them.
- Asks for confirmation before opening more than five tabs, because restraint is a feature.
- Opens links with `noopener,noreferrer` protections so a newly opened page cannot control the EasyOpen tab.

## Privacy, in human words

Your pasted links stay in the browser. The frontend does not send them to an application API.

When the app is hosted at `easyopen.app`, Google Analytics is enabled to measure site traffic. The tracker is not initialized on other hosts, including local development. The display font is also loaded from Google Fonts; neither service receives the links you paste into the tool.

Opening a link naturally sends your browser to that destination. EasyOpen cannot make `https://definitely-not-a-cryptid.example` less suspicious; it can only avoid helping it commandeer the tab that opened it.

## Quick start

This project is an Nx 13 workspace maintained with Node.js 20.

```bash
nvm use
npm install
npm start
```

Then visit the local URL printed by Nx (normally `http://localhost:4200`).

If you do not use `nvm`, install Node.js 20 and npm 10 or 11 before installing dependencies. The repository includes `.nvmrc`, an `engines` declaration, and a committed npm lockfile to keep the vintage tooling from wandering off and joining a jazz band.

## Useful commands

```bash
npm start             # run the browser app
npm run build         # production frontend build
npm test              # frontend unit tests
npm run lint          # frontend linting
npm run format:check  # verify formatting
```

## Project map

```text
apps/
  easy-open/          browser-only URL normalizer and bulk opener
  api/                legacy NestJS/TypeORM prototype; not used by the frontend
libs/
  api-interfaces/     early shared-interface scaffolding
```

## A note about `apps/api`

The API directory is an unfinished historical prototype, not a production service and not part of the default EasyOpen workflow. It has no supported npm scripts, no authentication or migration strategy, and must **not** be deployed with real user data. The useful, supported thing in this repository is the browser-only `easy-open` application.

Keeping the prototype visible is deliberate: old experiments deserve daylight, labels, and a stern little sign that says “do not feed after midnight.”

## Contributing

Issues and pull requests are welcome. Please keep changes focused, preserve the browser-only privacy model, add or update tests for behavior changes, and run the relevant commands above before opening a PR.

For security-sensitive reports, please do not post exploit details in a public issue. Use GitHub's private vulnerability-reporting feature when it is enabled for the repository.

## Credits

Created by David Matteo. Original idea by Carl V. Rossi.

## License

[MIT](LICENSE) © 2026 David Matteo.
