# Tailwind CSS

The pages load `css/tailwind.css`, a prebuilt file committed to the repo. GitHub Pages serves it as is; there is no build step on deploy.

It replaced the Tailwind Play CDN (`cdn.tailwindcss.com`), which compiles CSS in the browser at runtime and is not meant for production. The Play CDN served Tailwind 3.4.17, so the file is built with that version.

Regenerate it whenever you add or change Tailwind classes in any page, then commit the result. Run this from a scratch folder outside the repo, so no `node_modules` lands here:

```sh
npm install tailwindcss@3.4.17
npx tailwindcss -c <repo>/tailwind/tailwind.config.js -i <repo>/tailwind/input.css -o <repo>/css/tailwind.css --minify
```

A class that is missing from the built file has no effect on the page, so check the page after any class change.
