import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
const root="src/design-system";
const layers=["foundations","atoms","molecules","organisms","templates","pages"];
const list=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?list(path.join(dir,entry.name)):[path.join(dir,entry.name)]);
test("all active UI components are in one atomic hierarchy",()=>{
  for(const layer of layers) assert.ok(fs.statSync(path.join(root,layer)).isDirectory());
  for(const file of list("src").filter(f=>f.endsWith(".tsx"))) assert.ok(file.startsWith(root+"/")||["src/index.tsx","src/App.tsx"].includes(file),file);
});
test("lower layers do not import higher layers or bypass link/button atoms",()=>{
  for(let index=1;index<layers.length;index++){
    for(const file of list(path.join(root,layers[index])).filter(f=>f.endsWith(".tsx"))){
      const content=fs.readFileSync(file,"utf8");
      for(const match of content.matchAll(/from\s+["']([^"']+)["']/g)){
        if(!match[1].startsWith(".")) continue;
        const target=path.normalize(path.join(path.dirname(file),match[1]));
        const layer=layers.findIndex(n=>target.startsWith(root+"/"+n+"/"));
        assert.ok(layer<0||layer<=index,`${file} imports higher layer ${target}`);
        if(index<5) assert.notEqual(target,root+"/index",`${file} uses barrel from lower layer`);
      }
      if(index>1)assert.doesNotMatch(content,/<(?:a|button|input|select|textarea)(?:\s|>)/,`${file} uses unshared control`);
    }
  }
});
test("all experience entries have unique stable deep links",()=>{
  const data=fs.readFileSync("src/data/experienceData.ts","utf8");
  const slugs=[...data.matchAll(/slug: "([a-z0-9-]+)"/g)].map(m=>m[1]);
  assert.equal(slugs.length,(data.match(/period: "/g)||[]).length);
  assert.equal(new Set(slugs).size,slugs.length);
  assert.ok(slugs.includes("levrx-full-stack-engineer"));
});
test("authored colour values live in foundations",()=>{
  for(const file of list(root).filter(f=>f.endsWith(".css")&&!f.includes("/foundations/"))){
    assert.doesNotMatch(fs.readFileSync(file,"utf8"),/#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})\b|rgba?\(/i,file);
  }
});

test("no orphaned TypeScript source modules",()=>{
  const tsFiles=list("src").filter(f=>/\.tsx?$/.test(f));
  const visited=new Set();
  function walk(file){
    if(visited.has(file))return;
    visited.add(file);
    const source=fs.readFileSync(file,"utf8");
    for(const m of source.matchAll(/(?:from\s+|import\s*)["'](\.[^"']+)["']/g)){
      const target=path.normalize(path.join(path.dirname(file),m[1]));
      const found=[target,target+".ts",target+".tsx",path.join(target,"index.ts"),path.join(target,"index.tsx")].find(f=>tsFiles.includes(f));
      if(found)walk(found);
    }
  }
  walk("src/index.tsx");
  assert.deepEqual(tsFiles.filter(f=>!visited.has(f)),[]);
});

test("lower atomic layers do not depend on portfolio-specific content",()=>{
  for(const layer of ["atoms","molecules","organisms","templates"]){
    for(const file of list(path.join(root,layer)).filter(f=>f.endsWith(".tsx"))){
      const content=fs.readFileSync(file,"utf8");
      for(const m of content.matchAll(/from\s+["']([^"']+)["']/g)){
        if(m[1].startsWith(".")){
          const target=path.normalize(path.join(path.dirname(file),m[1]));
          assert.ok(!target.startsWith("src/data/"),file+" imports business content");
        }
      }
    }
  }
});
test("critical foreground and control border pairs meet contrast targets",()=>{
  const {tokens}=JSON.parse(fs.readFileSync(root+"/foundations/token-registry.json","utf8"));
  const values=Object.fromEntries(tokens.map(x=>[x.name,x.value]));
  const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
  const lum=v=>v.map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
  const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
  const canvas=rgb(values["--bg-primary"]);
  const composite=key=>{const raw=values[key].match(/[\d.]+/g).map(Number);return canvas.map((v,i)=>(raw[i]/255)*raw[3]+v*(1-raw[3]));};
  const surfaces={canvas,hover:composite("--surface-hover"),card:composite("--surface-subtle"),accentSurface:composite("--accent-soft")};
  for(const key of ["--text-primary","--text-secondary","--accent"]){
    for(const [name,background] of Object.entries(surfaces))assert.ok(contrast(rgb(values[key]),background)>=4.5,key+" on "+name);
  }
  for(const name of ["canvas","hover","card"])assert.ok(contrast(rgb(values["--control-border"]),surfaces[name])>=3,"control edge on "+name);
  assert.ok(contrast(canvas,rgb(values["--accent"]))>=4.5,"primary button text");
});
test("style guide consumes the authoritative token registry",()=>{
  const source=fs.readFileSync(root+"/pages/DesignSystemPage.tsx","utf8");
  assert.match(source,/import registry from ["']\.\.\/foundations\/token-registry\.json["']/);
  assert.match(source,/registry\.tokens\.filter/);
});

test("one collection pattern and shared article compositions serve the actual pages",()=>{
  const pages=path.join(root,"pages");
  const home=fs.readFileSync(path.join(pages,"HomeContent.tsx"),"utf8");
  assert.match(home,/<CardSection\b/);
  assert.doesNotMatch(home,/<CardList\b|<SectionFooterLink\b/);
  for(const name of ["ExperiencePage.tsx","WorkPage.tsx"]){
    const content=fs.readFileSync(path.join(pages,name),"utf8");
    assert.match(content,/<ArticleSection\b/);
    assert.doesNotMatch(content,/section\.paragraphs\.map/);
    assert.match(content,/<CardList\b/);
    assert.doesNotMatch(content,/<ResponsiveArchive\b|<DataTable\b/);
  }
  assert.equal(fs.existsSync(path.join(root,"organisms/ResponsiveArchive.tsx")),false);
  assert.doesNotMatch(fs.readFileSync(root+"/templates/PageTemplates.tsx","utf8"),/Luke Weller|function ResponsiveArchive/);
});

test("library reference content uses mobile-friendly directory and reference compositions",()=>{
  const source=fs.readFileSync(root+"/pages/DesignSystemPage.tsx","utf8");
  assert.match(source,/<DirectoryList\b/);
  assert.match(source,/<ReferenceList\b/);
  assert.doesNotMatch(source,/<DataTable\b/);
});

test("simplified palette retains the approved navy and blue identity and shared compositions",()=>{
  const registry=JSON.parse(fs.readFileSync(root+"/foundations/token-registry.json","utf8"));
  return import("node:crypto").then(({createHash})=>{
    const digest=createHash("sha256").update(JSON.stringify(registry.tokens.filter(t=>t.group==="colour"))).digest("hex");
    assert.equal(digest,"9536624a129079a3def2cccf2641524268168a54832e80caca425106e0bb9255","Colour changes require an intentional brand decision.");
    const values=Object.fromEntries(registry.tokens.map(t=>[t.name,t.value]));
    assert.equal(values["--bg-primary"],"#0b1220");
    assert.equal(values["--accent"],"#67d3ff");
    assert.equal(registry.tokens.filter(t=>t.group==="colour").length,10);
    assert.deepEqual(registry.tokens.filter(t=>t.group==="typography"&&t.name.startsWith("--type-")).map(t=>t.name).sort(),["--type-base","--type-emphasis","--type-section","--type-sm","--type-title"]);
    const profile=fs.readFileSync(root+"/organisms/ProfilePanel.tsx","utf8");
    assert.doesNotMatch(profile,/<SectionNavigation\b|<PrimaryNavigation\b/);
    const app=fs.readFileSync("src/App.tsx","utf8");
    assert.equal((app.match(/<SiteLayout\b/g)||[]).length,1);
    assert.equal((app.match(/<PrimaryNavigation\b/g)||[]).length,1);
    assert.doesNotMatch(profile,/isMobileNavPinned|navSentinelRef/);
    const template=fs.readFileSync(root+"/templates/PageTemplates.tsx","utf8");
    assert.equal((template.match(/<PageHeader\b/g)||[]).length,2);
  });
});

test("comparison semantics and colour swatches have one shared rendering owner",()=>{
  const read=file=>fs.readFileSync(path.join(root,file),"utf8");
  const comparison=read("molecules/ResponsiveComparison.tsx");
  assert.match(comparison,/<DataTable\b/);
  assert.match(comparison,/<ReferenceList\b/);
  assert.match(comparison,/ds-responsive-table/);
  assert.match(comparison,/ds-mobile-cards/);
  const library=read("pages/DesignSystemPage.tsx");
  assert.equal((library.match(/<ColourSwatches\b/g)||[]).length,2);
  assert.doesNotMatch(library,/ds-swatch-grid|ds-swatch-colour/);
});


test("no speculative standalone form components or gallery-only feedback variants",()=>{
  for(const file of ["atoms/FormControls.tsx","molecules/FormFields.tsx","organisms/FormStateExample.tsx"])assert.equal(fs.existsSync(path.join(root,file)),false);
  const css=fs.readFileSync(path.join(root,"foundations/primitives.css"),"utf8");
  assert.doesNotMatch(css,/\.ds-(field|choice|control|form|notice)\b/);
});
