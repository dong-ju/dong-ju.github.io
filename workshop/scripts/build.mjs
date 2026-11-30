import {build} from "esbuild";
// Compile the canonical TSX entry into the one existing app entry. No per-work HTML output.
await build({entryPoints:["src/main.tsx"],outfile:"src/main.js",bundle:true,format:"esm",platform:"browser",target:["es2022"],minify:true,legalComments:"eof",define:{"process.env.NODE_ENV":'"production"'}});
