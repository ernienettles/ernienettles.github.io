# GraphX It source

`../graphx-it.js` is built from this folder. To rebuild after a change:

    npm i three@0.188 clipper-lib esbuild
    npx esbuild main.js --bundle --minify --format=esm --outfile=../graphx-it.js
