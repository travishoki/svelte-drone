# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.9.0 create --template minimal --types ts --add prettier eslint vitest="usages:unit,component" tailwindcss="plugins:none" devtools="plugins:rolldown,vite,vitest" ai-tools="ide:claude-code+delivery:plugin+optInSkills:none" --install yarn svelte-drone
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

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

## Deploying to Bluehost by FTP

1. Build the site with `yarn build`.
2. Connect to your Bluehost account with an FTP client (such as FileZilla or Cyberduck), using the FTP details from your Bluehost control panel.
3. Open `public_html` on the server (or the folder for your domain or subdomain).
4. Upload **everything inside** the local `build/` folder (not the `build` folder itself), replacing any old files. `index.html` should end up directly in `public_html`.
5. Visit your domain to check it.

Each time you make changes, build again and re-upload the contents of `build/`. Files whose names contain a random hash (in `_app/immutable/`) change on every build, so you can delete the old `_app` folder on the server before uploading to keep things tidy.

> The site expects to live at the root of a domain or subdomain (like `example.com` or `drone.example.com`). To put it in a subfolder instead (like `example.com/drone`), the build needs to know that folder's path first. See [`paths.base`](https://svelte.dev/docs/kit/configuration#paths).
