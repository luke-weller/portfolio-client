import fs from "node:fs";
const source=new URL("../src/design-system/foundations/token-registry.json",import.meta.url);
const target=new URL("../src/design-system/foundations/tokens.css",import.meta.url);
const {tokens,responsive,colorScheme}=JSON.parse(fs.readFileSync(source,"utf8"));
if(new Set(tokens.map(token=>token.name)).size!==tokens.length) throw new Error("Duplicate design token");
const names=new Set(tokens.map(token=>token.name));
for(const token of tokens){
 if(!/^--[a-z0-9-]+$/.test(token.name)||!token.value||/[;{}]/.test(token.value)||!token.label||!token.usage)throw new Error("Invalid design token: "+token.name);
 for(const match of token.value.matchAll(/var\((--[a-z0-9-]+)\)/g))if(!names.has(match[1]))throw new Error("Unknown token alias: "+match[1]);
}
if(!["light","dark"].includes(colorScheme))throw new Error("Invalid colour scheme");
const output="/* Generated from token-registry.json. Edit the registry, not this file. */\n:root {\n  color-scheme: "+colorScheme+";\n  color-scheme: only "+colorScheme+";\n"+tokens.map(t=>"  "+t.name+": "+t.value+";").join("\n")+"\n}\n"+(responsive.length?"\n"+responsive.map(r=>"@media (max-width:"+r.maxWidth+"px) { :root { "+Object.entries(r.values).map(([k,v])=>{if(!names.has(k))throw new Error("Unknown responsive token "+k);return k+": "+v+";"}).join(" ")+" } }").join("\n")+"\n":"");
if(process.argv.includes("--check")){if(fs.readFileSync(target,"utf8")!==output)throw new Error("Generated design tokens are stale. Run yarn tokens:generate.");console.log("Design token registry and generated CSS match.");}
else fs.writeFileSync(target,output);
