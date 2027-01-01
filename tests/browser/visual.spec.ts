import {test,expect} from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

// A missing reference fails CI. Never learn or update snapshots automatically.
// A manually requested feature-branch preflight can capture review candidates
// without failing for intentional design differences. PRs and protected branch
// runs remain strict, with no automatic reference acceptance.
const cases=[{name:"home",route:"/"},{name:"role-detail",route:"/experience/levrx-full-stack-engineer"},{name:"experience-archive",route:"/experience"},{name:"work-archive",route:"/work"},{name:"earlier-career",route:"/experience/earlier-career"},{name:"case-study",route:"/work/example-order-status"},{name:"style-guide-controls",route:"/design-system/atoms",section:"#atoms"},{name:"form-states",route:"/design-system/states",section:"#states > .ds-panel:nth-of-type(2)"},{name:"library-directory",route:"/design-system"}] as const;
for(const example of cases){
  test("visual reference "+example.name,async({page},info)=>{
    test.skip(info.project.name==="webkit-mobile","Image references use pinned Chromium; WebKit is covered by functional and accessibility tests.");
    await page.goto(example.route);
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    // Disable the decorative pointer glow to make captures repeatable.
    await page.addStyleTag({content:".App-body::before{display:none!important}"});
    await page.evaluate(async()=>{await document.fonts.ready;});
    const filename=example.name+".png";
    const baseline=path.join("tests/browser/__snapshots__",info.project.name,filename);
    const candidate=path.join("test-results/visual-candidates",info.project.name,filename);
    fs.mkdirSync(path.dirname(candidate),{recursive:true});
    const section="section" in example?page.locator(example.section):null;
    const options={animations:"disabled" as const,caret:"hide" as const,scale:"css" as const};
    if(section)await section.screenshot({...options,path:candidate});
    else await page.screenshot({...options,path:candidate});
    if(process.env.PORTFOLIO_VISUAL_CANDIDATES_ONLY==="true"){
      if(process.env.CI && (process.env.GITHUB_EVENT_NAME!=="workflow_dispatch" || process.env.GITHUB_REF_TYPE!=="branch" || !process.env.GITHUB_REF_NAME || ["main","develop"].includes(process.env.GITHUB_REF_NAME))) {
        throw Error("Visual candidate mode is not allowed for pull requests or protected branches.");
      }
      return;
    }
    expect(fs.existsSync(baseline),"Missing reviewed visual reference: "+baseline).toBeTruthy();
    if(section)await expect(section).toHaveScreenshot(filename,{...options,maxDiffPixelRatio:.005});
    else await expect(page).toHaveScreenshot(filename,{...options,maxDiffPixelRatio:.005});
  });
}
