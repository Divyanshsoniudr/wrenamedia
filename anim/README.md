# Follow 100 visitors (three.js scene)

`order-flow.js` is the source of the homepage scene. The site loads the built copy, `lib/order-flow.mjs`,
so no extra npm install is needed.

To change the scene: edit `order-flow.js`, then rebuild the copy:

    npx esbuild anim/order-flow.js --bundle --minify --format=esm --outfile=lib/order-flow.mjs

(That needs `three` installed once: `npm i -D three esbuild`.)
