import {test,expect,type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const detail="/experience/levrx-full-stack-engineer";
const sample="/work/example-order-status";
const libraryRoutes=["colours","spacing","typography","layout","atoms","states","molecules","organisms","templates"].map(section=>"/design-system/"+section);
const pageRoutes=["/","/experience",detail,"/work",sample,"/design-system",...libraryRoutes];
const noPageOverflow=async(page:Page)=>{
  const widths=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:window.innerWidth}));
  expect(widths.scroll).toBeLessThanOrEqual(widths.viewport+1);
};

test("home → role → archive, with a recoverable unknown role",async({page})=>{
  await page.goto("/");
  await expect(page.getByRole("heading",{name:"Luke Weller",exact:true})).toBeVisible();
  await page.getByRole("link",{name:/Full Stack Engineer · Levrx Technology Inc/}).click();
  await expect(page).toHaveURL(new RegExp(detail+"$"));
  await expect(page.getByRole("heading",{name:"Full Stack Engineer",exact:true})).toBeVisible();
  await expect(page.getByRole("link",{name:/Visit Levrx/})).toBeVisible();
  await page.getByRole("link",{name:"All experience",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Experience Archive"})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Education",exact:true})).toBeVisible();
  await page.goto("/experience/unknown-role");
  await expect(page.getByRole("heading",{name:"Experience not found"})).toBeVisible();
});

test("all 18 experience routes render from archive data",async({page},testInfo)=>{
  await page.goto("/experience");
  const hrefs=await page.locator("tbody a[href^='/experience/']").evaluateAll(els=>els.map(el=>el.getAttribute("href")!));
  expect(hrefs).toHaveLength(18);
  expect(new Set(hrefs).size).toBe(18);
  const routes=testInfo.project.name==="chromium-desktop"?hrefs:hrefs.slice(0,3);
  for(const href of routes){
    await page.goto(href);
    await expect(page.getByRole("heading",{level:1})).not.toHaveText("Experience not found");
    await expect(page.getByRole("heading",{name:"Overview"})).toBeVisible();
    await noPageOverflow(page);
  }
});

test("case study walkthrough, reset and disabled boundary states",async({page})=>{
  await page.goto(sample);
  await expect(page.getByText("Fictional example · editorial preview")).toBeVisible();
  const next=page.getByRole("button",{name:"Next",exact:true});
  const back=page.getByRole("button",{name:"Back",exact:true});
  await expect(back).toBeDisabled();
  const figure=page.getByRole("img",{name:/Fictional order received/});
  await figure.scrollIntoViewIfNeeded();
  await expect.poll(()=>figure.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  for(let index=2;index<=4;index++){await next.click();await expect(page.getByText("Step "+index+" of 4",{exact:true})).toBeVisible();}
  await expect(next).toBeDisabled();
  await page.getByRole("button",{name:"Reset",exact:true}).click();
  await expect(back).toBeDisabled();
  await expect(page.getByText("Step 1 of 4",{exact:true})).toBeVisible();
});

test("style guide navigates and changes real component state",async({page})=>{
  await page.goto("/design-system");
  await expect(page.getByRole("heading",{name:"Design library",exact:true})).toBeVisible();
  await page.getByRole("link",{name:/Buttons and links/}).click();
  await expect(page).toHaveURL(/\/design-system\/atoms$/);
  await page.getByRole("button",{name:"Primary action",exact:true}).click();
  await expect(page.getByText("Sample interaction: Primary action selected")).toBeVisible();
  await expect(page.getByRole("button",{name:"Loading…"})).toBeDisabled();
  await page.getByRole("link",{name:"All library sections",exact:true}).click();
  await page.getByRole("link",{name:/Molecules/}).click();
  await page.getByRole("button",{name:"Professional",exact:true}).click();
  await expect(page.getByRole("button",{name:"Professional",exact:true})).toHaveAttribute("aria-pressed","true");
  await expect(page.getByText("Selected filter: Professional")).toBeVisible();
});

test("reflow across all page types and at 200% text size",async({page})=>{
  test.setTimeout(75_000);
  for(const route of pageRoutes){
    await page.goto(route);
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    await noPageOverflow(page);
  }
  // Enlarged text, not claimed as a physical-device browser-zoom test.
  for(const route of ["/",detail,"/design-system","/design-system/states","/design-system/layout"]){
    await page.goto(route);
    await page.addStyleTag({content:"html { font-size: 200% !important; }"});
    await noPageOverflow(page);
  }
});

test("keyboard navigation and focus remain visible beside pinned navigation",async({page})=>{
  await page.goto("/");
  const nav=page.getByRole("navigation",{name:"Section navigation"});
  await nav.getByRole("link",{name:"Work Experience",exact:true}).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link",{name:/Full Stack Engineer · Levrx/})).toBeFocused();
  const visible=await page.evaluate(()=>{
    const target=document.activeElement as HTMLElement,sticky=document.querySelector(".left-pane__nav--pinned");
    const top=target.getBoundingClientRect().top;
    return !sticky||top>=sticky.getBoundingClientRect().bottom-1;
  });
  expect(visible).toBeTruthy();
});

test("automated WCAG A/AA accessibility checks across actual routes",async({page})=>{
  test.setTimeout(120_000);
  for(const route of pageRoutes){
    await page.goto(route);
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
    expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),route).toEqual([]);
  }
});

test("production-shaped hostname hides fictional work but retains public style guide",async({page})=>{
  // Serve exact built assets in a reserved, synthetic hostname. No live
  // domain requests, credentials, or production writes.
  const root=path.resolve("build");
  const mime:Record<string,string>={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml"};
  await page.route("http://portfolio-production.invalid/**",async route=>{
    const pathname=new URL(route.request().url()).pathname;
    let file=path.resolve(root,"."+pathname);
    if(file!==root&&!file.startsWith(root+path.sep))return route.abort();
    if(!fs.existsSync(file)||!fs.statSync(file).isFile())file=path.join(root,"index.html");
    await route.fulfill({path:file,contentType:mime[path.extname(file)]??"application/octet-stream"});
  });
  await page.goto("http://portfolio-production.invalid/");
  await expect(page.getByRole("heading",{name:"Luke Weller",exact:true})).toBeVisible();
  await expect(page.getByText("Fictional example",{exact:true})).toHaveCount(0);
  await expect(page.getByRole("link",{name:"Design library",exact:true})).toBeVisible();
  await page.goto("http://portfolio-production.invalid/design-system");
  await expect(page.getByRole("heading",{name:"Design library",exact:true})).toBeVisible();
  await page.goto("http://portfolio-production.invalid/work/example-order-status");
  await expect(page.getByRole("heading",{name:"Case study not found"})).toBeVisible();
});

test("shared field states, accessible validation, save, failure and recovery",async({page})=>{
  await page.goto("/design-system/states");
  const states=page.locator("#states");
  const error=states.getByRole("textbox",{name:"Required field with error"});
  await expect(error).toHaveAttribute("aria-invalid","true");
  await expect(error).toHaveAccessibleDescription(/Enter a title/);
  const warning=states.getByRole("textbox",{name:"Warning field"});
  await expect(warning).not.toHaveAttribute("aria-invalid","true");
  await expect(warning).toHaveAccessibleDescription(/Review the wording/);
  await expect(states.getByRole("textbox",{name:"Read-only field"})).toHaveAttribute("readonly","");
  await expect(states.getByRole("textbox",{name:"Disabled field"})).toBeDisabled();
  const category=states.getByRole("combobox",{name:"Category"});
  await category.selectOption("professional");
  await expect(category).toHaveValue("professional");
  const form=states.getByRole("form",{name:"Example project form"});
  const title=form.getByRole("textbox",{name:"Project title (required)"});
  await form.getByRole("button",{name:"Save example"}).click();
  await expect(title).toHaveAttribute("aria-invalid","true");
  await expect(title).toBeFocused();
  await title.fill("Example project");
  await expect(title).not.toHaveAttribute("aria-invalid","true");
  await form.getByRole("radio",{name:"Professional"}).check();
  await expect(form.getByRole("radio",{name:"Personal"})).not.toBeChecked();
  await form.getByRole("textbox",{name:"Notes"}).fill("Keep my text");
  await form.getByRole("checkbox",{name:"Simulate a save error"}).check();
  await form.getByRole("button",{name:"Save example"}).click();
  await expect(form.getByRole("button",{name:"Saving…"})).toBeDisabled();
  await expect(form.getByRole("button",{name:"Saving…"})).toHaveAttribute("aria-busy","true");
  await expect(form.getByText(/The simulated save failed/)).toBeVisible();
  await expect(title).toHaveValue("Example project");
  await expect(form.getByRole("textbox",{name:"Notes"})).toHaveValue("Keep my text");
  await form.getByRole("checkbox",{name:"Simulate a save error"}).uncheck();
  await form.getByRole("button",{name:"Save example"}).click();
  await expect(form.getByText(/Example saved locally/)).toBeVisible();
  await form.getByRole("button",{name:"Reset example"}).click();
  await expect(title).toHaveValue("");
  await expect(form.getByRole("radio",{name:"Personal"})).toBeChecked();
  await expect(form.getByText(/Example saved locally/)).toHaveCount(0);
  await page.goto("/design-system/atoms");
  const actions=page.locator("#atoms");
  const toggle=actions.getByRole("button",{name:"Toggle selection"});
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed","true");
  await expect(actions.getByRole("button",{name:"Disabled primary"})).toBeDisabled();
  await noPageOverflow(page);
});


test("mobile-friendly library directory, chapter routes and backwards-compatible deep links",async({page})=>{
  test.setTimeout(75_000);
  await page.goto("/design-system");
  const links=page.locator("a[href^='/design-system/']");
  await expect(links).toHaveCount(libraryRoutes.length);
  await expect(page.locator("table")).toHaveCount(0);
  for(const route of libraryRoutes){
    await page.locator(`a[href="${route}"]`).click();
    await expect(page).toHaveURL(new RegExp(route+"$"));
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    await noPageOverflow(page);
    if(page.viewportSize()!.width<=700)await expect(page.locator("table:visible")).toHaveCount(0);
    await page.getByRole("link",{name:"All library sections",exact:true}).click();
    await expect(page.getByRole("heading",{name:"Design library",exact:true})).toBeVisible();
  }
  await page.goto("/design-system#states");
  await expect(page.getByRole("heading",{name:"Forms and states",exact:true})).toBeVisible();
  await page.getByText("State coverage reference",{exact:true}).click();
  await expect(page.locator("dt").filter({hasText:"Form workflow"})).toBeVisible();
  await page.goto("/design-system/colours");
  await page.getByText("All supporting surface and decoration tokens",{exact:true}).click();
  await expect(page.getByText("Surface hover",{exact:true})).toBeVisible();
  await noPageOverflow(page);
});
