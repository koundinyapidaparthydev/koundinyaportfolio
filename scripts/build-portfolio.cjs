// Render the public route only. Admin, APIs and local files stay outside Hosting.
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
process.chdir(root);
const out = "build/firebase";
fs.mkdirSync(out, { recursive: true });
for (const source of ["data/resume.ts", "app/page.tsx"]) {
  const target = "build/render/" + source.replace(/\.tsx?$/, ".js");
  fs.mkdirSync(path.dirname(target), {recursive:true});
  const compiled = ts.transpileModule(fs.readFileSync(source,"utf8"), {
    fileName: source, compilerOptions: {jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}
  });
  fs.writeFileSync(target,compiled.outputText);
}
const Home = require("../build/render/app/page.js").default;
const markup = renderToStaticMarkup(React.createElement(Home));
fs.writeFileSync(out+"/index.html",`<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Koundinya Pidaparthy · Software Engineer</title>
<meta name="description" content="Explore 100x, Codebird, Asklytics and HackerProof, with working demos and source code by Koundinya Pidaparthy.">
<link rel="stylesheet" href="/portfolio.css"></head><body>${markup}</body></html>`);
fs.writeFileSync("build/render/styles.css","@tailwind base; @tailwind utilities;");
execFileSync("node_modules/.bin/tailwindcss",["-i","build/render/styles.css","--content","app/page.tsx","-o",out+"/portfolio.css","--minify"],{stdio:"inherit"});
fs.appendFileSync(out+"/portfolio.css",fs.readFileSync("app/folio.css"));
fs.mkdirSync(out+"/work",{recursive:true});
for(const name of ["100x","codebird","asklytics","hackerproof"]){
  fs.copyFileSync("public/work/"+name+".jpg",out+"/work/"+name+".jpg");
}
