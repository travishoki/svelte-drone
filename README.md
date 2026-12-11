# Svelte Drone

A small LEGO-style game for [Travis Hoki's portfolio](https://travishoki.com), built with SvelteKit. A drone flies over a line-up of job candidates: pick the best one for the job and put them on the pedestal, drop the rest in the trash!

## About

Travis Hoki made this in one day to learn Svelte and put a decade of React experience to the test. You play the hiring manager, and one of these candidates is the obvious hire!

## Powered By

- 2 degrees
- 15 years of software development experience
- 10 years of React.js experience
- 1 day of Svelte

Code assisted by Claude Code.

![The game: a LEGO drone above four job applicants, standing between a trash can and a pedestal](docs/screenshot.png)

## How To Play

**Pick the best candidate for the job!** Help sort out the candidates by transporting them with the drone. Put the best candidate on the pedestal, and drop the rest in the trash!

<img src="docs/candidates.png" width="340" alt="Hoki, applicant #1, stands by the pedestal with a green check: the best candidate. A friend, applicant #2, stands by the trash can with a red cross: the rest">

### Controls

Fly the drone over a candidate, dive to pick them up, then drop them where they should go.

#### Desktop

<img src="docs/controls.png" width="204" alt="The controls from the Instructions dialog: A, S and D, or the arrow keys, to fly left, dive and fly right, then Space to drop">

#### Mobile

On a phone or tablet, use the buttons along the bottom of the screen.

<img src="docs/touch-controls.png" width="319" alt="The touch controls: left and right buttons to hold to fly, then dive and drop buttons to tap">

## Desktop First

The game is built desktop first, to be played with a keyboard on a big screen. On phones and tablets it still works, with touch buttons standing in for the keys, but it isn't as polished.

## How It's Built

- [SvelteKit](https://svelte.dev/docs/kit) with Svelte 5 runes and TypeScript, built as a static site
- [Tailwind CSS](https://tailwindcss.com) for styling
- The drone, characters, trash can and pedestal are drawn as SVGs, sized in LEGO bricks so everything scales together
- [Vitest](https://vitest.dev) for tests

## Developing

This project uses Yarn and Node 22.23.0 (see `.nvmrc`). Switch to the right Node version and install dependencies:

```sh
nvm use
yarn install
```

Then start a development server:

```sh
yarn dev

# or start the server and open the app in a new browser tab
yarn dev --open
```

## Building

This project is a static site (it uses [`adapter-static`](https://svelte.dev/docs/kit/adapter-static)). Building it creates plain HTML, JavaScript, CSS and images in the `build/` folder, with no server needed:

```sh
yarn build
```

You can preview the production build with `yarn preview`.

## Checking

```sh
yarn check   # type check
yarn lint    # Prettier and ESLint
yarn test    # tests
```

Component tests (`*.svelte.spec.ts`) run in a real browser through Playwright. There aren't any yet; before adding one, download its browsers once with `npx playwright install`.

## Deploying

The built site is just files, so any static web host works. To upload it by FTP:

1. Build the site with `yarn build`.
2. Connect to your web host with an FTP client (such as FileZilla or Cyberduck), using the FTP details from your host.
3. Open the folder your site is served from (often `public_html`).
4. Upload **everything inside** the local `build/` folder (not the `build` folder itself), replacing any old files. `index.html` should end up directly in that folder.
5. Visit your domain to check it.

Each time you make changes, build again and re-upload the contents of `build/`. Files whose names contain a random hash (in `_app/immutable/`) change on every build, so you can delete the old `_app` folder on the server before uploading to keep things tidy.

> The site expects to live at the root of a domain or subdomain (like `example.com` or `drone.example.com`). To put it in a subfolder instead (like `example.com/drone`), the build needs to know that folder's path first. See [`paths.base`](https://svelte.dev/docs/kit/configuration#paths).
