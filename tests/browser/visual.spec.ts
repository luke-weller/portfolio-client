import {test,expect} from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

// Capture-only mode is limited to feature preflight; never auto-accept references.
const cases=[{name:"home",route:"/"},{name:"role-detail",route:"/experience/levrx-full-stack-engineer"},{name:"experience-archive",route:"/experience"},{name:"work-archive",route:"/work"},{name:"earlier-career",route:"/experience/earlier-career"},{name:"relocation",route:"/experience/relocation"},{name:"case-study",route:"/work/example-order-status"},{name:"style-guide-controls",route:"/design-system/atoms",section:"#button",fitSection:true},{name:"style-guide-links",route:"/design-system/atoms",section:"#link",fitSection:true},{name:"molecule-reference-index",route:"/design-system/molecules"},{name:"molecule-reference-filter",route:"/design-system/molecules",section:"#filter-group",fitSection:true},{name:"organism-example",route:"/design-system/organisms",section:"#step-simulation",fitSection:true},{name:"template-reference-index",route:"/design-system/templates"},{name:"page-reference-index",route:"/design-system/pages"},{name:"library-directory",route:"/design-system"},{name:"foundations-directory",route:"/design-system/foundations"},{name:"colour-foundations",route:"/design-system/colours",section:"#colours"},{name:"typography-foundations",route:"/design-system/typography",section:"#typography"},{name:"home-about",route:"/#about",section:"#about"},{name:"about-page",route:"/about"},{name:"record-states",route:"/design-system/molecules",section:"#record-states"},{name:"home-experience",route:"/#experience",section:"#experience"},{name:"spacing-foundations",route:"/design-system/spacing",section:"#spacing"},{name:"layout-foundations",route:"/design-system/layout",section:"#layout",fitSection:true},{name:"responsive-foundations",route:"/design-system/layout",section:"#responsive",fitSection:true},{name:"motion-foundations",route:"/design-system/layout",section:"#motion",fitSection:true},{name:"layout-acceptance",route:"/design-system/layout",section:"#layout-checks",fitSection:true},{name:"role-skills",route:"/experience/levrx-full-stack-engineer",section:"#role-context"},{name:"case-methods",route:"/work/example-order-status",section:"#methods"}] as const;
for(const example of cases){
  test("visual reference "+example.name,async({page},info)=>{
    test.skip(info.project.name==="webkit-mobile","Image references use pinned Chromium; WebKit is covered by functional and accessibility tests.");
    await page.goto(example.route);
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    await page.evaluate(async()=>{await document.fonts.ready;});
    const filename=example.name+".png";
    const baseline=path.join("tests/browser/__snapshots__",info.project.name,filename);
    const candidate=path.join("test-results/visual-candidates",info.project.name,filename);
    fs.mkdirSync(path.dirname(candidate),{recursive:true});
    const section="section" in example?page.locator(example.section):null;
    // Fit tall sections below the real sticky header without changing width.
    if(section && "fitSection" in example && example.fitSection){
      const viewport=page.viewportSize()!;
      const contentHeight=await section.evaluate(el=>el.getBoundingClientRect().height);
      const headerHeight=await page.locator(".portfolio-site__header").evaluate(el=>el.getBoundingClientRect().height);
      await page.setViewportSize({width:viewport.width,height:Math.max(viewport.height,Math.ceil(contentHeight+headerHeight+64))});
      await section.evaluate(el=>el.scrollIntoView({block:"start",behavior:"auto"}));
    }
    const options={animations:"disabled" as const,caret:"hide" as const,scale:"css" as const};
    if(section)await section.screenshot({...options,path:candidate});
    else await page.screenshot({...options,path:candidate});
    if(process.env.PORTFOLIO_VISUAL_CANDIDATES_ONLY==="true"){
      const ref=process.env.GITHUB_REF_NAME??"";
      const event=process.env.GITHUB_EVENT_NAME;
      const featurePreflight=event==="push" && ref.startsWith("feature/") && ref.endsWith("-preflight");
      if(process.env.CI && (process.env.GITHUB_REF_TYPE!=="branch" || !ref || ["main","develop"].includes(ref) || (event!=="workflow_dispatch"&&!featurePreflight))) {
        throw Error("Visual candidate mode is not allowed for pull requests or protected branches.");
      }
      return;
    }
    expect(fs.existsSync(baseline),"Missing reviewed visual reference: "+baseline).toBeTruthy();
    if(section)await expect(section).toHaveScreenshot(filename,{...options,maxDiffPixelRatio:.005});
    else await expect(page).toHaveScreenshot(filename,{...options,maxDiffPixelRatio:.005});
  });
}
