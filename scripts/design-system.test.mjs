import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
const root="src/design-system";
const layers=["foundations","atoms","molecules","organisms","templates","pages"];
const list=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?list(path.join(dir,entry.name)):[path.join(dir,entry.name)]);
const authoredCss=()=>list(root).filter(file=>file.endsWith(".css")&&!file.endsWith("/tokens.css")).map(file=>fs.readFileSync(file,"utf8")).join("\n");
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

test("library navigation reuses the actual record list and reference compositions",()=>{
  const source=fs.readFileSync(root+"/pages/DesignSystemPage.tsx","utf8");
  assert.match(source,/<CardList\b/);
  assert.doesNotMatch(source,/<DirectoryList\b/);
  assert.doesNotMatch(authoredCss(),/\.ds-directory-/);
  assert.match(source,/<ReferenceList\b/);
  assert.doesNotMatch(source,/<DataTable\b/);
});

test("live library references exactly cover exported components and routed page patterns",()=>{
  const references=fs.readFileSync(root+"/pages/ComponentReferences.tsx","utf8");
  const groups=[["atoms","AtomReferences"],["molecules","MoleculeReferences"],["organisms","OrganismReferences"],["templates","TemplateReferences"],["pages","PageReferences"]];
  const titles=fn=>{
    const start=references.indexOf("export function "+fn+"(");
    assert.ok(start>=0,fn+" reference chapter exists");
    const end=references.indexOf("export function ",start+1);
    return [...references.slice(start,end<0?undefined:end).matchAll(/\{id:"[^"]+",title:"([^"]+)"/g)]
      .map(match=>match[1]).sort();
  };
  for(const [layer,fn] of groups.slice(0,-1)){
    const exported=[];
    for(const file of list(path.join(root,layer)).filter(name=>name.endsWith(".tsx"))){
      const source=fs.readFileSync(file,"utf8");
      for(const match of source.matchAll(/export (?:default )?function ([A-Z]\w*)/g))exported.push(match[1]);
      if(file.endsWith("/PortfolioCard.tsx")&&/export default PortfolioCardComponent/.test(source))exported.push("PortfolioCard");
    }
    assert.deepEqual(titles(fn),exported.sort(),layer+" contains missing or stale references");
  }
  const app=fs.readFileSync("src/App.tsx","utf8");
  const routed=[...app.matchAll(/import (\{[^}]+\}|[A-Z]\w*) from "\.\/design-system\/pages\/[^"]+"/g)]
    .flatMap(match=>match[1].replace(/[{}]/g,"").split(",").map(name=>name.trim()));
  assert.match(app,/title="Page not found"/);
  assert.deepEqual(titles("PageReferences"),[...routed,"Not-found page"].sort(),"actual page routes have missing or stale references");
  assert.doesNotMatch(references,/DirectoryList|FormControls|FormFields/);
});

test("editorial preview has one deliberate light palette and shared compositions",()=>{
  const registry=JSON.parse(fs.readFileSync(root+"/foundations/token-registry.json","utf8"));
  return import("node:crypto").then(({createHash})=>{
    const digest=createHash("sha256").update(JSON.stringify(registry.tokens.filter(t=>t.group==="colour"))).digest("hex");
    assert.equal(digest,"cc06866e0b06e5cb61d93db03c93920b6d8f9ec1e704b124db2c931eaf8f375a","Colour changes require an intentional brand decision.");
    const values=Object.fromEntries(registry.tokens.map(t=>[t.name,t.value]));
    assert.equal(values["--bg-primary"],"#faf9f6");
    assert.equal(registry.colorScheme,"light");
    const html=fs.readFileSync("public/index.html","utf8");
    assert.ok(html.includes(`name="color-scheme" content="${registry.colorScheme} only"`));
    assert.ok(html.includes(`name="theme-color" content="${values["--bg-primary"]}"`));
    assert.equal(values["--accent"],"#1d4ed8");
    assert.equal(values["--text-primary"],"#19232f");
    assert.equal(values["--heading-tracking"],"-.015em");
    assert.equal(values["--section-border"],"var(--control-border)");
    assert.equal(registry.tokens.filter(t=>t.group==="colour").length,11);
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
  assert.match(comparison,/<table\b/);
  assert.match(comparison,/scope="row"/);
  assert.match(comparison,/scope="col"/);
  assert.doesNotMatch(read("molecules/Compositions.tsx"),/function DataTable\b/);
  assert.match(comparison,/<ReferenceList\b/);
  assert.match(comparison,/ds-responsive-table/);
  assert.match(comparison,/ds-mobile-cards/);
  const library=read("pages/DesignSystemPage.tsx");
  assert.equal((library.match(/<ColourSwatches\b/g)||[]).length,2);
  assert.doesNotMatch(library,/ds-swatch-grid|ds-swatch-colour/);
});


test("no speculative standalone form components or gallery-only feedback variants",()=>{
  for(const file of ["atoms/FormControls.tsx","molecules/FormFields.tsx","organisms/FormStateExample.tsx"])assert.equal(fs.existsSync(path.join(root,file)),false);
  const css=authoredCss();
  assert.doesNotMatch(css,/\.ds-(field|choice|control|form|notice)\b/);
});


test("foundation tokens and responsive breakpoint documentation match authored styles",()=>{
  const registry=JSON.parse(fs.readFileSync(path.join(root,"foundations/token-registry.json"),"utf8"));
  const css=list("src").filter(file=>file.endsWith(".css")&&!file.endsWith("/tokens.css")).map(file=>fs.readFileSync(file,"utf8")).join("\n");
  const code=list("src").filter(file=>/\.tsx?$/.test(file)&&!file.endsWith("/DesignSystemPage.tsx")).map(file=>fs.readFileSync(file,"utf8")).join("\n");
  const declared=new Set(registry.tokens.map(token=>token.name));
  const references=new Set([...((css+"\n"+code).matchAll(/var\((--[a-z0-9-]+)\)/g))].map(match=>match[1]));
  for(const token of registry.tokens)for(const match of token.value.matchAll(/var\((--[a-z0-9-]+)\)/g))references.add(match[1]);
  assert.deepEqual([...declared].filter(name=>!references.has(name)),[],"No gallery-only or unused foundation tokens");
  assert.deepEqual([...references].filter(name=>!declared.has(name)),[],"All CSS variables are declared");
  const cssBreakpoints=new Set([...css.matchAll(/@media\s*[^{}]*?\((min|max)-width:\s*(\d+)px\)/g)].map(match=>Number(match[2])-(match[1]==="min"?1:0)));
  assert.deepEqual([...cssBreakpoints].sort((a,b)=>a-b),registry.breakpoints.map(bp=>bp.maxWidth).sort((a,b)=>a-b));
  const queriedContainers=[...css.matchAll(/@container\s+([a-z-]+)\s*\(min-width:\s*(\d+)rem\)/g)].map(match=>[match[1],Number(match[2])]).sort();
  assert.deepEqual(queriedContainers,registry.containers.map(rule=>[rule.name,rule.minRem]).sort());
  const heightBreakpoints=new Set([...css.matchAll(/@media\s*[^{}]*?\(max-height:\s*(\d+)px\)/g)].map(match=>Number(match[1])));
  assert.deepEqual([...heightBreakpoints].sort((a,b)=>a-b),registry.viewportHeights.map(rule=>rule.maxHeight).sort((a,b)=>a-b));
  assert.doesNotMatch(css,/transition\s*:\s*all\b/,"Avoid unbounded layout-related transitions.");

});

test("all checked-in case-study images are referenced by real or illustrative content",()=>{
  const data=list("src/data").filter(file=>file.endsWith(".ts")).map(file=>fs.readFileSync(file,"utf8")).join("\n");
  for(const asset of list("public/case-studies"))assert.ok(data.includes("/"+asset.slice("public/".length)),asset);
});

test("every authored CSS file is reachable through a source or stylesheet import",()=>{
  const files=list("src");
  const cssFiles=files.filter(file=>file.endsWith(".css"));
  const imported=new Set();
  for(const file of files.filter(file=>/\.(tsx?|css)$/.test(file))){
    const source=fs.readFileSync(file,"utf8");
    for(const match of source.matchAll(/(?:import\s+|@import\s+)["'](\.[^"']+\.css)["']/g)){
      imported.add(path.normalize(path.join(path.dirname(file),match[1])));
    }
  }
  assert.deepEqual(cssFiles.filter(file=>!imported.has(file)),[]);
});

test("skills are rendered through actual metadata lists, not a pill component",()=>{
  const css=authoredCss();
  assert.doesNotMatch(css,/\.ds-tag(?:\b|-)/);
  for(const page of ["ExperiencePage.tsx","WorkPage.tsx"])assert.match(fs.readFileSync(path.join(root,"pages",page),"utf8"),/<MetadataList\b/);
});


test("styles are co-located with their atomic owner and foundations remain global",()=>{
  assert.equal(fs.existsSync(path.join(root,"foundations/primitives.css")),false);
  const base=fs.readFileSync(path.join(root,"foundations/base.css"),"utf8");
  assert.doesNotMatch(base,/\.(?:ds|app|portfolio|profile|card)-[a-z0-9-]+/);
  const owned=[
    ["atoms/Primitives","ds-button"],["atoms/Link","ds-link-arrow"],
    ["molecules/Compositions","ds-section"],["molecules/PageHeader","ds-page-header"],
    ["molecules/ReferenceList","ds-reference-list"],["molecules/ResponsiveComparison","ds-comparison"],
    ["organisms/CardList","card-list"],["organisms/Navigation","ds-primary-nav"],
    ["organisms/PortfolioFooter","portfolio-footer"],["templates/PageTemplates","ds-detail"],
    ["pages/DesignSystemPage","ds-spacing-grid"]
  ];
  for(const [owner,selector] of owned){
    const css=fs.readFileSync(path.join(root,owner+".css"),"utf8");
    const tsx=fs.readFileSync(path.join(root,owner+".tsx"),"utf8");
    assert.ok(css.includes("."+selector),owner+" owns "+selector);
    assert.ok(tsx.includes('import "./'+owner.split("/").pop()+'.css"'),owner+" imports its styles");
  }
  assert.doesNotMatch(authoredCss(),/max-width:\s*65ch\b|\.portfolio-card__period\b|\.ds-table td p\b/);
});

test("navigation direction has a shared decorative atom and no unused link class variants",()=>{
  const read=file=>fs.readFileSync(path.join(root,file),"utf8");
  const link=read("atoms/Link.tsx");
  assert.match(link,/export function LinkArrow/);
  assert.match(link,/aria-hidden="true"/);
  assert.doesNotMatch(link,/app-link--/);
  for(const file of ["molecules/PortfolioCard.tsx","molecules/Compositions.tsx","pages/ComponentReferences.tsx"]){
    assert.match(read(file),/<LinkArrow\b/,file);
    assert.doesNotMatch(read(file),/>[→↗]<\/span>/,file);
  }
});
