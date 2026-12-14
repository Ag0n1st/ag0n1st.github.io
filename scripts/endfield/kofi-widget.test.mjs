import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read=path=>readFileSync(path,"utf8");
test("Official Ko-fi floating widget uses the requested account and colors, once via the shared footer",()=>{
 const widget=read("src/components/KoFiFloatingWidget.astro");
 assert.match(widget,/https:\/\/storage\.ko-fi\.com\/cdn\/scripts\/overlay-widget\.js/);
 assert.match(widget,/kofiWidgetOverlay\.draw\("ag0n1st"/);
 for(const [key,value] of [["type","floating-chat"],["floating-chat.donateButton.text","Support me"],["floating-chat.donateButton.background-color","#00b9fe"],["floating-chat.donateButton.text-color","#fff"]]){
  assert.ok(widget.includes('"'+key+'": "'+value+'"'));
 }
 assert.match(widget,/script\.async = true/);
 assert.match(widget,/document\.getElementById\("kofi-floating-widget-script"\)/);
 assert.match(read("src/components/SiteFooter.astro"),/<\/footer>\s*<KoFiFloatingWidget \/>/);
 for(const path of ["src/layouts/EndfieldPlaceholder.astro","src/components/pages/HomePage.astro","src/components/pages/EndfieldHome.astro","src/pages/about.astro","src/pages/en/about/index.astro","src/pages/nte.astro","src/pages/en/nte/index.astro","src/pages/posts/[slug].astro"]){
  const source=read(path);
  assert.match(source,/<SiteFooter\b/,path);
  assert.doesNotMatch(source,/overlay-widget\.js/,path);
 }
});

test("Only the floating Ko-fi launcher is scaled to 80 percent on mobile",()=>{
 const widget=read("src/components/KoFiFloatingWidget.astro");
 const css=widget.split("<style is:global>")[1];
 assert.match(css,/@media \(max-width: 680px\)/);
 assert.match(css,/\.floatingchat-container-wrap,\s*\.floatingchat-container-wrap-mobi\s*\{/);
 assert.match(css,/scale: 0\.8 !important/);
 assert.match(css,/transform-origin: left bottom !important/);
 assert.doesNotMatch(css,/popup-iframe/);
});
