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
      if(index>1)assert.doesNotMatch(content,/<(?:a|button)(?:\s|>)/,`${file} uses unshared control`);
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
