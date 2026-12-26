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
const { resumeData } = require("../build/render/data/resume.js");
const names = resumeData.projects.map((project) => project.name);
const title = "Koundinya Pidaparthy · Software Engineer";
const description = `Explore ${names.slice(0,-1).join(", ")} and ${names.at(-1)}, with working demos and source code by Koundinya Pidaparthy.`;
fs.writeFileSync(out+"/index.html",`<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#faf8f3">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/GeistVF.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="/portfolio.css"></head><body>${markup}</body></html>`);
fs.writeFileSync(out+"/favicon.svg",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1d1e1a"/><text x="32" y="43" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="30" fill="#faf8f3">KP.</text></svg>');
fs.mkdirSync(out+"/fonts",{recursive:true});
for(const font of ["GeistVF.woff","GeistMonoVF.woff"]){
  fs.copyFileSync("app/fonts/"+font,out+"/fonts/"+font);
}
fs.writeFileSync("build/render/styles.css","@tailwind base; @tailwind utilities;");
execFileSync("node_modules/.bin/tailwindcss",["-i","build/render/styles.css","--content","app/page.tsx","-o",out+"/portfolio.css","--minify"],{stdio:"inherit"});
fs.appendFileSync(out+"/portfolio.css",fs.readFileSync("app/folio.css"));
fs.mkdirSync(out+"/work",{recursive:true});
// Projects with image "" have no screenshot; the rest default to public/work/<lowercase name>.jpg.
for(const project of resumeData.projects){
  if(project.image === "") continue;
  const file = project.image || `/work/${project.name.toLowerCase()}.jpg`;
  fs.copyFileSync("public"+file,out+file);
}
