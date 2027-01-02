import {test,expect,type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const detail="/experience/levrx-full-stack-engineer";
const earlier="/experience/earlier-career";
const move="/experience/relocation";
const sample="/work/example-order-status";
const libraryLayers=["foundations","atoms","molecules","organisms","templates","pages"].map(section=>"/design-system/"+section);
const foundationRoutes=["colours","spacing","typography","layout"].map(section=>"/design-system/"+section);
const libraryRoutes=[...libraryLayers,...foundationRoutes];
const pageRoutes=["/","/about","/experience",detail,earlier,move,"/work",sample,"/design-system",...libraryRoutes];
const noPageOverflow=async(page:Page)=>{
  // WebKit may briefly report stale scroll geometry after navigation.
  await expect.poll(async()=>page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth),{
    message:page.url()+" page width",timeout:3000
  }).toBeLessThanOrEqual(1);
};

test("hero contact action has balanced vertical spacing",async({page})=>{
  await page.goto("/");
  const hero=page.locator(".profile-intro");
  const action=hero.getByRole("link",{name:"Connect on LinkedIn",exact:true});
  await expect(action).toBeVisible();
  await expect(action).toHaveAttribute("href","https://www.linkedin.com/in/wellerluke/");
  await expect(action).toHaveAttribute("target","_blank");
  await expect(action).toHaveClass("app-link");
  await expect(action).toHaveCSS("min-height","44px");
  await expect(action.locator(".ds-link-arrow")).toHaveAttribute("aria-hidden","true");
  await expect(action.locator(".ds-link-arrow svg")).toHaveAttribute("focusable","false");
  const spacing=await hero.evaluate(el=>{
    const role=el.querySelector(".profile-intro__role")!.getBoundingClientRect();
    const summary=el.querySelector(".profile-intro__role + .ds-text")!.getBoundingClientRect();
    const actions=el.querySelector(".ds-actions")!.getBoundingClientRect();
    return {textGap:summary.top-role.bottom,actionGap:actions.top-summary.bottom};
  });
  expect(spacing.textGap).toBeGreaterThan(0);
  expect(spacing.actionGap).toBeCloseTo(spacing.textGap*1.5);
  await noPageOverflow(page);
});

test("shared terminal rhythm avoids duplicated padding before the footer",async({page})=>{
  await page.goto("/");
  const home=page.locator(".portfolio-layout");
  const footer=page.locator(".portfolio-site__footer");
  await expect(home).toBeVisible();
  await expect(footer).toBeVisible();
  const geometry=await page.evaluate(()=>{
    const main=document.querySelector(".portfolio-layout")!;
    const section=document.querySelector(".portfolio-main")!;
    const last=section.lastElementChild!;
    const footer=document.querySelector(".portfolio-site__footer")!;
    return {
      templatePadding:getComputedStyle(main).paddingBottom,
      sectionGap:parseFloat(getComputedStyle(section).rowGap),
      footerGap:parseFloat(getComputedStyle(footer).marginTop),
      terminalGap:footer.getBoundingClientRect().top-last.getBoundingClientRect().bottom,
      contentGaps:[...section.children].map(el=>getComputedStyle(el).rowGap)
    };
  });
  expect(geometry.templatePadding).toBe("0px");
  expect(geometry.footerGap).toBeCloseTo(geometry.sectionGap);
  expect(geometry.terminalGap).toBeCloseTo(geometry.footerGap,0);
  expect(new Set(geometry.contentGaps).size).toBe(1);
  await page.goto("/experience");
  await expect(page.locator(".ds-archive")).toHaveCSS("padding-bottom","0px");
  await noPageOverflow(page);
});

test("home → role → archive, with a recoverable unknown role",async({page})=>{
  await page.goto("/");
  await expect(page.getByRole("heading",{name:"Luke Weller",exact:true})).toBeVisible();
  await expect(page.getByText("I build intuitive, reliable software, using AI to spend more time solving the right problems.",{exact:true})).toBeVisible();
  await expect(page.locator("#about").getByRole("link",{name:"More about me",exact:true})).toHaveAttribute("href","/about");
  await expect(page.locator("#about p")).toHaveCount(1);
  await page.getByRole("link",{name:/Full Stack Engineer · Levrx Technology Inc/}).click();
  await expect(page).toHaveURL(new RegExp(detail+"$"));
  await expect(page.getByRole("heading",{name:"Full Stack Engineer",exact:true})).toBeVisible();
  await expect(page.getByRole("link",{name:/Visit Levrx/})).toBeVisible();
  await page.getByRole("link",{name:"Experience",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Experience",exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Education",exact:true})).toBeVisible();
  await page.goto("/experience/unknown-role");
  await expect(page.getByRole("heading",{name:"Experience not found"})).toBeVisible();
});

test("featured roles, relocation and earlier-career page preserve the full history",async({page})=>{
  await page.goto("/");
  const cards=page.locator("#experience .portfolio-card");
  await expect(cards).toHaveCount(3);
  await expect(cards.locator("a")).toHaveCount(3);
  expect(await cards.locator("a").evaluateAll(links=>links.map(link=>link.getAttribute("href")))).toEqual([detail,"/experience/netcompany-software-developer-consultant","/experience/flight-centre-ux-designer"]);
  await expect(cards.locator(`a[href="${move}"]`)).toHaveCount(0);
  await expect(cards.locator(".ds-metadata-list")).toHaveCount(0);
  await expect(cards.getByRole("link",{name:"Earlier Career",exact:true})).toHaveCount(0);
  await page.getByRole("link",{name:"See full experience",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Experience",exact:true})).toBeVisible();
  await page.locator("main > .card-list").getByRole("link",{name:"Earlier Career",exact:true}).click();
  await expect(page).toHaveURL(new RegExp(earlier+"$"));
  await expect(page.getByRole("heading",{name:"Earlier Career",exact:true})).toBeVisible();
  await expect(page.locator("#career-story-3").getByRole("link",{name:"managing business accounts"})).toHaveAttribute("href","/experience/flight-centre-corporate-account-manager");
  await expect(page.locator("#roles dt")).toHaveCount(13);
  await expect(page.locator("#roles").getByRole("link")).toHaveCount(0);
  await noPageOverflow(page);
  await page.getByRole("link",{name:"Experience",exact:true}).click();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(page.getByRole("heading",{name:"Experience",exact:true})).toBeVisible();
  const archiveLinks=page.locator("main > .card-list a[href^='/experience/']");
  await expect(archiveLinks).toHaveCount(6);
  const hrefs=await archiveLinks.evaluateAll(els=>els.map(el=>el.getAttribute("href")!));
  expect(hrefs).toHaveLength(6);
  expect(new Set(hrefs).size).toBe(6);
  expect(hrefs[1]).toBe(move);
  await expect(page.getByRole("heading",{name:"Moving from England to America",exact:true})).toBeVisible();
  for(const href of hrefs){
    await page.goto(href);
    await expect(page.getByRole("heading",{level:1})).not.toHaveText("Experience not found");
    await expect(page.locator(".ds-page-header .ds-text--lead")).toBeVisible();
    if(href!==earlier)await expect(page.locator("#experience-section-0")).toBeVisible();
    await noPageOverflow(page);
  }
  await page.goto("/experience/xplore-centre-manager-suffolk");
  await expect(page).toHaveURL(new RegExp(earlier+"$"));
  await expect(page.locator("#roles dt")).toHaveCount(13);
  await page.goto(move);
  await expect(page).toHaveURL(new RegExp(move+"$"));
  await expect(page.getByRole("heading",{name:"Moving from England to America",exact:true})).toBeVisible();
  await expect(page.locator("main")).toContainText("three children under the age of two");
  await expect(page.getByRole("heading",{name:"Skills and company"})).toHaveCount(0);
  await expect(page.locator("main a[href='/experience/netcompany-software-developer-consultant']").first()).toBeVisible();
  await expect(page.getByRole("link",{name:"Levrx",exact:true})).toHaveAttribute("href",detail);
  await noPageOverflow(page);
});

test("case study walkthrough, reset and disabled boundary states",async({page})=>{
  await page.goto(sample);
  await expect(page.getByText("Fictional example",{exact:true})).toBeVisible();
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
  await expect(page.locator("[aria-live=polite]").filter({hasText:"Step 1 of 4"})).toBeVisible();
});

test("style guide navigates and changes real component state",async({page})=>{
  await page.goto("/design-system");
  await expect(page.getByRole("heading",{name:"Design library",exact:true})).toBeVisible();
  await page.getByRole("link",{name:/Atoms/}).click();
  await expect(page).toHaveURL(/\/design-system\/atoms$/);
  await page.getByRole("button",{name:"Primary action",exact:true}).click();
  await expect(page.getByText("Sample interaction: Primary action selected")).toBeVisible();
  await expect(page.getByRole("button",{name:"Unavailable"})).toBeDisabled();
  await expect(page.getByRole("button",{name:"Disabled primary"})).toBeDisabled();
  await page.getByRole("link",{name:"All library sections",exact:true}).click();
  await page.getByRole("link",{name:/Molecules/}).click();
  await page.getByRole("button",{name:"Professional",exact:true}).click();
  await expect(page.getByRole("button",{name:"Professional",exact:true})).toHaveAttribute("aria-pressed","true");
  await expect(page.getByText("Selected filter: Professional")).toBeVisible();
  await page.getByText("Jump to a reference",{exact:true}).click();
  await page.getByRole("list",{name:"Reference index"}).getByRole("link",{name:"PortfolioCard",exact:true}).click();
  await expect(page.getByRole("heading",{name:"PortfolioCard",exact:true,level:2})).toBeFocused();
  await page.goto("/design-system/organisms");
  await page.getByText("Jump to a reference",{exact:true}).click();
  await page.getByRole("list",{name:"Reference index"}).getByRole("link",{name:"ProfilePanel",exact:true}).click();
  await expect(page.getByRole("heading",{name:"ProfilePanel",exact:true,level:2})).toBeFocused();
});

test("library references expose every real component, variants and states through the shared record navigation",async({page})=>{
  test.setTimeout(120_000);
  const categories={
    atoms:["button","link","heading","text","brand-icon","link-arrow"],
    molecules:["record-states","metadata-list","actions","filter-group","content-section","page-header","linked-paragraph","related-link","panel","figure","reference-list","disclosure","colour-swatches","proportion-bars","responsive-comparison"],
    organisms:["profile-panel","primary-navigation","breadcrumbs","related-navigation","card-list","collection-example","article-example","step-simulation","portfolio-footer","page-layout-example","responsive-examples","motion-examples","reading-example"],
    templates:["site-layout","home-template","archive-template","detail-template"],
    pages:["home-page","work-archive","case-study-detail","experience-archive","experience-detail","about-page","design-system-page","not-found-page"]
  };
  await page.goto("/design-system");
  await expect(page.getByRole("list",{name:"Atomic design hierarchy"}).locator(".portfolio-card")).toHaveCount(6);
  await expect(page.locator("main .portfolio-card__meta")).toHaveCount(0);
  for(const [chapter,ids] of Object.entries(categories)){
    await page.goto("/design-system/"+chapter);
    await page.getByText("Jump to a reference",{exact:true}).click();
    const index=page.getByRole("list",{name:"Reference index"});
    await expect(index.getByRole("link")).toHaveCount(ids.length);
    for(const id of ids){
      await expect(index.locator(`a[href="#${id}"]`)).toHaveCount(1);
      const section=page.locator("#"+id);
      await expect(section.locator(":scope > h2")).toBeVisible();
      await expect(section.locator(":scope > .ds-text--meta").first()).toContainText("Variants:");
      await expect(section.locator(":scope > .ds-text--meta").first()).toContainText("States:");
    }
    await expect(page.locator(".ds-directory-list")).toHaveCount(0);
    await expect(page.locator("main .ds-panel")).toHaveCount(chapter==="organisms"?1:0);
    await noPageOverflow(page);
  }
});

test("inline links use strong primary text and persistent keyboard focus rather than a default underline",async({page})=>{
  await page.goto("/about");
  const example=page.locator("article .ds-inline-link").first();
  await expect(example).toBeVisible();
  await expect(example).toHaveCSS("text-decoration-line","none");
  await expect(example).toHaveCSS("font-weight","700");
  await expect(example).toHaveCSS("color","rgb(25, 35, 47)");
  await page.keyboard.press("Tab");
  await example.focus();
  await expect(example).toBeFocused();
  await expect(example).toHaveCSS("outline-style","solid");
  await expect(example).toHaveCSS("text-decoration-line","underline");
  await noPageOverflow(page);
});

test("reflow across all page types and at 200% text size",async({page})=>{
  test.setTimeout(120_000);
  for(const route of pageRoutes){
    await page.goto(route);
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    await noPageOverflow(page);
  }
  // Enlarged text, not claimed as a physical-device browser-zoom test.
  for(const route of ["/","/about",detail,earlier,move,"/design-system",...libraryRoutes]){
    await page.goto(route);
    await page.addStyleTag({content:"html { font-size: 200% !important; }"});
    await noPageOverflow(page);
  }
});

test("whole visitor journey uses visible navigation, keyboard and direct links",async({page})=>{
  await page.goto("/");
  const nav=page.getByRole("navigation",{name:"Portfolio navigation"});
  await expect(nav.getByRole("link",{name:"Home"})).toHaveAttribute("aria-current","page");
  const work=nav.getByRole("link",{name:"Projects",exact:true});
  await work.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole("heading",{name:"My projects",exact:true})).toBeVisible();
  await expect(work).toHaveAttribute("aria-current","page");
  await page.locator("main > .card-list").getByRole("link",{name:"Making complex order progress understandable"}).click();
  await expect(page).toHaveURL(new RegExp(sample+"$"));
  await expect(page.getByRole("heading",{name:"Making complex order progress understandable"})).toBeVisible();
  await expect(work).toHaveAttribute("aria-current","location");
  await expect(page.getByRole("link",{name:"LinkedIn",exact:true})).toHaveAttribute("href","https://www.linkedin.com/in/wellerluke/");
  await nav.getByRole("link",{name:"Experience",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Experience",exact:true})).toBeVisible();
  await nav.getByRole("link",{name:"About",exact:true}).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading",{name:"About me",exact:true})).toBeVisible();
  await expect(page.locator("main a[href^=\"/experience/\"]")).toHaveCount(6);
  await expect(page.getByRole("link",{name:"Levrx",exact:true})).toHaveAttribute("href",detail);
  await expect(page.locator("main")).toContainText("show people what could be better before it ever becomes a ticket");
  await expect(nav.getByRole("link",{name:"About",exact:true})).toHaveAttribute("aria-current","page");
  await page.goto("/#about");
  await expect(page.locator("#about-heading")).toBeFocused();
  expect(await page.locator("#about").evaluate(el=>getComputedStyle(el).outlineStyle)).toBe("none");
  expect(await page.locator("#about-heading").evaluate(el=>getComputedStyle(el).outlineStyle)).toBe("none");
  await expect(page.locator(".portfolio-site__header")).toHaveCSS("position","sticky");
  for(const fragment of ["work","experience"]){
    await page.goto("/#"+fragment);
    await expect(page.locator("#"+fragment+"-heading")).toBeFocused();
  }
  await nav.getByRole("link",{name:"Home",exact:true}).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading",{name:"Luke Weller",exact:true})).toBeVisible();
});

test("editorial composition adapts through phone, tablet and wide desktop",async({page},info)=>{
  test.skip(info.project.name!=="chromium-desktop","Chromium viewport sweep complements the mobile projects.");
  test.setTimeout(120_000);
  for(const width of [320,390,700,701,768,899,900,1024,1365,1920]){
    await page.setViewportSize({width,height:900});
    await page.goto("/");
    await expect(page.getByRole("heading",{name:"Luke Weller",exact:true})).toBeVisible();
    const nav=page.getByRole("navigation",{name:"Portfolio navigation"});
    await expect(nav.getByRole("link",{name:"Projects",exact:true})).toBeVisible();
    await expect(nav.getByRole("link",{name:"Experience"})).toBeVisible();
    await expect(nav.getByRole("link",{name:"About"})).toBeVisible();
    const sizes=await nav.getByRole("link").evaluateAll(els=>els.map(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height})));
    expect(sizes.every(size=>size.width>=44&&size.height>=44)).toBeTruthy();
    const heroBoundary=await page.locator(".portfolio-main").evaluate(el=>({top:getComputedStyle(el).borderTopWidth,space:getComputedStyle(el).paddingTop}));
    expect(heroBoundary.top).toBe("2px");
    expect(parseFloat(heroBoundary.space)).toBeGreaterThanOrEqual(24);
    const order=await page.locator(".portfolio-main > section").evaluateAll(sections=>sections.map(section=>section.id));
    expect(order).toEqual(["work","experience","about"]);
    const sectionBounds=await page.locator(".portfolio-main > section").evaluateAll(items=>items.map(el=>({space:getComputedStyle(el).paddingTop,border:getComputedStyle(el).borderTopWidth})));
    expect(sectionBounds.slice(1).every(x=>x.border==="2px"&&parseFloat(x.space)>=32)).toBeTruthy();
    const dividers=await page.evaluate(()=>({section:getComputedStyle(document.querySelector(".portfolio-main")!).borderTopColor,item:getComputedStyle(document.querySelector(".card-list > li + li")!).borderTopColor}));
    expect(dividers.section).not.toBe(dividers.item);
    const navBoundary=await nav.evaluate(el=>{
      const current=el.querySelector("a[aria-current=page]")!;
      const navStyle=getComputedStyle(el);
      const currentStyle=getComputedStyle(current);
      return {width:navStyle.borderBottomWidth,colour:navStyle.borderBottomColor,
        indicatorWidth:currentStyle.borderBottomWidth,indicatorColour:currentStyle.borderBottomColor,
        bottom:el.getBoundingClientRect().bottom,indicatorBottom:current.getBoundingClientRect().bottom};
    });
    expect(navBoundary.width).toBe("2px");
    expect(navBoundary.colour).toBe(dividers.section);
    expect(navBoundary.indicatorWidth).toBe("4px");
    expect(navBoundary.indicatorColour).not.toBe(navBoundary.colour);
    expect(Math.abs(navBoundary.bottom-navBoundary.indicatorBottom)).toBeLessThan(1);
    const boundaries=await page.locator(".ds-primary-nav, .portfolio-main, .portfolio-main > .ds-section + .ds-section, #work .card-list > li + li, .portfolio-footer").evaluateAll(items=>items.map(el=>({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right})));
    expect(boundaries.every(b=>width<=700?Math.abs(b.left)<1&&Math.abs(b.right-width)<1:b.left>0&&b.right<width)).toBeTruthy();
    const contentAlignment=await page.locator("#work .portfolio-card__heading").evaluateAll(items=>items.map(el=>el.getBoundingClientRect().left));
    expect(contentAlignment.every(x=>Math.abs(x-contentAlignment[0]!)<1)).toBeTruthy();
    await expect(page.getByText(/Editorial preview:/)).toHaveCount(0);
    await expect(page.locator("#work .ds-metadata-list")).toHaveCount(0);
    await expect(page.getByRole("button",{name:"Download résumé"})).toHaveCount(0);
    const work=page.locator("#work .card-list");
    const columns=await work.evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
    expect(columns).toBe(1);
    const recordColumns=await work.locator(".portfolio-card").first().evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
    const recordWidth=await work.evaluate(el=>({width:el.clientWidth,root:parseFloat(getComputedStyle(document.documentElement).fontSize)}));
    expect(recordColumns).toBe(recordWidth.width>=50*recordWidth.root?2:1);
    if(width<=390){
      const visibleNav=await nav.getByRole("link").evaluateAll(links=>links.map(link=>{
        const rect=link.getBoundingClientRect();
        return {left:rect.left,right:rect.right,top:rect.top};
      }));
      expect(visibleNav).toHaveLength(4);
      expect(visibleNav.every(link=>link.left>=0&&link.right<=width&&Math.abs(link.top-visibleNav[0]!.top)<1)).toBeTruthy();
      expect(await page.locator("#work-heading").evaluate(el=>el.getBoundingClientRect().top)).toBeLessThan(440);
      expect(await page.locator("#work .portfolio-card").first().evaluate(el=>el.getBoundingClientRect().top)).toBeLessThan(550);
    }
    expect(await page.locator("#work-heading").evaluate(el=>el.getBoundingClientRect().top)).toBeLessThan(900);
    await noPageOverflow(page);
    await page.goto("/design-system/colours");
    await noPageOverflow(page);
    const library=page.locator(".ds-library-chapter");
    await expect(library).toBeVisible();
    const libraryGeometry=await library.evaluate(el=>{
      const pageGutter=parseFloat(getComputedStyle(document.querySelector(".portfolio-site__header")!).paddingLeft);
      const libraryGutter=parseFloat(getComputedStyle(el).paddingLeft);
      const heading=el.querySelector(".ds-page-header")!.getBoundingClientRect();
      return {pageGutter,libraryGutter,left:heading.left,right:heading.right};
    });
    expect(libraryGeometry.libraryGutter).toBeCloseTo(libraryGeometry.pageGutter);
    if(width<=700){
      expect(Math.abs(libraryGeometry.left)).toBeLessThan(1);
      expect(Math.abs(libraryGeometry.right-width)).toBeLessThan(1);
    }
    await page.goto("/experience");
    await expect(page.locator("main > .card-list .portfolio-card")).toHaveCount(6);
    await expect(page.locator("main table")).toHaveCount(0);
    await noPageOverflow(page);
    await page.goto(sample);
    await noPageOverflow(page);
    const comparison=page.locator(".ds-comparison").first();
    const cw=await comparison.evaluate(el=>({width:el.clientWidth,root:parseFloat(getComputedStyle(document.documentElement).fontSize)}));
    await expect(page.locator("table:visible")).toHaveCount(cw.width>=36*cw.root?1:0);
  }
});

test("automated WCAG A/AA accessibility checks across actual routes",async({page})=>{
  test.setTimeout(120_000);
  for(const route of pageRoutes){
    await page.goto(route);
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("heading",{level:1})).toHaveCount(1);
    const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
    expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),route).toEqual([]);
  }
});

test("production-shaped hostname hides fictional work but retains public style guide",async({page})=>{
  // Synthetic hostname: no live production requests.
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
  await expect(page.getByRole("navigation",{name:"Portfolio navigation"}).getByRole("link",{name:"Projects",exact:true})).toHaveCount(0);
  await expect(page.getByRole("link",{name:"Design library",exact:true})).toBeVisible();
  await page.goto("http://portfolio-production.invalid/design-system");
  await expect(page.getByRole("heading",{name:"Design library",exact:true})).toBeVisible();
  await page.goto("http://portfolio-production.invalid/work/example-order-status");
  await expect(page.getByRole("heading",{name:"Case study not found"})).toBeVisible();
});

test("mobile-friendly library directory, chapter routes and backwards-compatible deep links",async({page})=>{
  test.setTimeout(75_000);
  await page.goto("/design-system");
  const links=page.locator("a[href^='/design-system/']");
  await expect(links).toHaveCount(libraryLayers.length);
  await expect(page.locator("table")).toHaveCount(0);
  for(const route of libraryLayers){
    await page.locator(`a[href="${route}"]`).click();
    await expect(page).toHaveURL(new RegExp(route+"$"));
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    await noPageOverflow(page);
    for(const comparison of await page.locator(".ds-comparison").all()){
      const size=await comparison.evaluate(el=>({width:el.clientWidth,root:parseFloat(getComputedStyle(document.documentElement).fontSize)}));
      await expect(comparison.locator("table:visible")).toHaveCount(size.width>=36*size.root?1:0);
    }
    await page.getByRole("link",{name:"All library sections",exact:true}).click();
    await expect(page.getByRole("heading",{name:"Design library",exact:true})).toBeVisible();
  }
  await page.goto("/design-system/foundations");
  for(const route of foundationRoutes){
    await expect(page.locator(`a[href="${route}"]`)).toBeVisible();
    await page.locator(`a[href="${route}"]`).click();
    await expect(page).toHaveURL(new RegExp(route+"$"));
    await noPageOverflow(page);
    await page.getByRole("link",{name:"Foundations",exact:true}).click();
  }
  await page.goto("/design-system#states");
  await expect(page.getByRole("heading",{name:"Molecules",exact:true})).toBeVisible();
  await expect(page).toHaveURL(/\/design-system\/molecules#record-states$/);
  await expect(page.getByRole("heading",{name:"PortfolioCard",exact:true})).toBeVisible();
  await page.goto("/design-system/colours");
  await page.getByText("All supporting surface and border tokens",{exact:true}).click();
  await expect(page.getByText("Interactive surface",{exact:true})).toBeVisible();
  await noPageOverflow(page);
});


test("card title is a matching link and the whole record is clickable",async({page})=>{
  await page.goto("/");
  const card=page.locator("#work .portfolio-card").first();
  await expect(card.getByRole("link")).toHaveCount(1);
  await expect(card.getByRole("link")).toHaveAccessibleName("Making complex order progress understandable");
  await card.click();
  await expect(page).toHaveURL(/\/work\/example-order-status$/);
  await expect(page.getByRole("heading",{level:1})).toHaveText("Making complex order progress understandable");
});


test("keyboard can bypass repeated navigation; landmarks and actual button states remain accessible",async({page})=>{
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip=page.getByRole("link",{name:"Skip to main content",exact:true});
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.getByRole("navigation",{name:"Portfolio navigation"})).toHaveCount(1);
  await page.goto("/design-system/atoms");
  await expect(page.getByRole("button",{name:"Primary action",exact:true})).toBeEnabled();
  await expect(page.getByRole("button",{name:"Disabled primary",exact:true})).toBeDisabled();
  for(const route of libraryRoutes){
    await page.goto(route);
    await expect(page.locator("main form, main input, main textarea, main select")).toHaveCount(0);
  }
});


test("work and experience use one record pattern, with single separators and a single persistent keyboard focus ring",async({page})=>{
  await page.goto("/");
  for(const section of ["work","experience"]){
    const list=page.locator("#"+section+" .card-list");
    await expect(list).toBeVisible();
    const borders=await list.locator(":scope > li").evaluateAll(items=>items.map(el=>({top:getComputedStyle(el).borderTopWidth,bottom:getComputedStyle(el).borderBottomWidth})));
    expect(borders[0]).toEqual({top:"0px",bottom:"0px"});
    expect(borders.slice(1).every(x=>x.top==="1px"&&x.bottom==="0px")).toBeTruthy();
  }
  const cards=page.locator("#work .portfolio-card");
  await cards.nth(0).getByRole("link").focus();
  await page.keyboard.press("Tab");
  const focused=cards.nth(1).getByRole("link");
  await expect(focused).toBeFocused();
  expect(await focused.evaluate(el=>getComputedStyle(el).outlineStyle)).toBe("none");
  expect(await focused.evaluate(el=>getComputedStyle(el,"::after").outlineStyle)).toBe("solid");
  await page.waitForTimeout(900);
  expect(await focused.evaluate(el=>getComputedStyle(el,"::after").outlineStyle)).toBe("solid");
  await page.goto("/#about");
  await expect(page.locator("#about-heading")).toBeFocused();
  expect(await page.locator("#about").evaluate(el=>getComputedStyle(el).outlineStyle)).toBe("none");
  await page.goto("/work");
  const first=page.locator("main > .card-list > li").first();
  await expect(first).toBeVisible();
  expect(await first.evaluate(el=>getComputedStyle(el).borderTopWidth)).toBe("0px");
  const archiveBoundaries=await page.locator("main > .ds-page-header, main > .card-list > li + li").evaluateAll(items=>items.map(el=>({
    left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,
    border:el.matches(".ds-page-header")?getComputedStyle(el).borderBottomWidth:getComputedStyle(el).borderTopWidth
  })));
  expect(archiveBoundaries[0]!.border).toBe("2px");
  expect(archiveBoundaries.slice(1).every(b=>b.border==="1px")).toBeTruthy();
  const width=page.viewportSize()!.width;
  expect(archiveBoundaries.every(b=>width<=700?Math.abs(b.left)<1&&Math.abs(b.right-width)<1:b.left>0&&b.right<width)).toBeTruthy();
  await noPageOverflow(page);
});


test("skills and case-study methods use one plain-text accessible list",async({page})=>{
  await page.goto(detail);
  const skills=page.getByRole("list",{name:"Skills and technologies"});
  await expect(skills).toBeVisible();
  await expect(skills.getByRole("listitem").filter({hasText:"Java"})).toBeVisible();
  expect(await skills.getByRole("listitem").first().evaluate(el=>getComputedStyle(el).backgroundColor)).toBe("rgba(0, 0, 0, 0)");
  await page.goto(sample);
  await expect(page.getByRole("list",{name:"Methods and technologies"})).toBeVisible();
  await expect(page.locator(".ds-tag, .ds-tag-list")).toHaveCount(0);
  await page.goto("/design-system/layout");
  await page.getByText("Layout, motion and sizing tokens",{exact:true}).click();
  await expect(page.getByText("Related link padding",{exact:true})).toBeVisible();
});


test("sticky navigation and archive back-links work without hiding focused content",async({page})=>{
  await page.goto("/");
  const header=page.locator(".portfolio-site__header");
  const nav=page.getByRole("navigation",{name:"Portfolio navigation"});
  await expect(header).toHaveCSS("position","sticky");
  await page.evaluate(()=>window.scrollTo({top:document.body.scrollHeight,behavior:"auto"}));
  await expect.poll(()=>header.evaluate(el=>Math.abs(el.getBoundingClientRect().top))).toBeLessThanOrEqual(1);
  await nav.getByRole("link",{name:"About",exact:true}).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading",{name:"About me",exact:true})).toBeVisible();
  await page.goto("/#about");
  const about=page.locator("#about-heading");
  await expect(about).toBeFocused();
  await expect.poll(()=>page.evaluate(()=>document.getElementById("about-heading")!.getBoundingClientRect().top >= document.querySelector(".portfolio-site__header")!.getBoundingClientRect().bottom-1)).toBeTruthy();
  await page.goto(detail);
  await page.getByRole("link",{name:"← All experience",exact:true}).click();
  await expect(page).toHaveURL(/\/experience$/);
  await page.goto(sample);
  await page.getByRole("link",{name:"← Projects",exact:true}).click();
  await expect(page).toHaveURL(/\/work$/);
  await page.goto("/#about");
  await page.addStyleTag({content:"html{font-size:200%!important}"});
  await about.focus();
  await about.evaluate(el=>el.scrollIntoView({block:"start",behavior:"auto"}));
  await expect(about).toBeFocused();
  await expect.poll(()=>page.evaluate(()=>document.getElementById("about-heading")!.getBoundingClientRect().top >= document.querySelector(".portfolio-site__header")!.getBoundingClientRect().bottom-1)).toBeTruthy();
  await noPageOverflow(page);
});


test("home About teaser leads to the full approved personal story",async({page})=>{
  await page.goto("/");
  const teaser=page.locator("#about");
  await expect(teaser.locator("p")).toHaveCount(1);
  await expect(teaser).not.toContainText("heavy lifting in development");
  await teaser.getByRole("link",{name:"More about me"}).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading",{name:"A new life in America"})).toBeVisible();
  await expect(page.getByText(/I studied Business at the University of Kent/)).toBeVisible();
  await expect(page.locator("main")).toContainText("three children under the age of two");
  await expect(page.getByRole("heading",{name:"How I work with AI"})).toBeVisible();
  await expect(page.locator("main")).toContainText("I still own the decisions, testing and quality of the software.");
  await expect(page.getByRole("link",{name:"Explore my experience"})).toHaveAttribute("href","/experience");
  await page.getByRole("link",{name:"moved from England to upstate New York"}).click();
  await expect(page).toHaveURL(new RegExp(move+"$"));
  await expect(page.getByRole("heading",{name:"Moving from England to America"})).toBeVisible();
  await noPageOverflow(page);
});


test("content-aware grids stack in narrow containers and with enlarged text",async({page},info)=>{
  test.skip(info.project.name!=="chromium-desktop","Desktop container test complements mobile reflow and accessibility checks.");
  await page.setViewportSize({width:1365,height:900});
  await page.goto("/");
  const list=page.locator("#work .card-list");
  const first=list.locator(".portfolio-card").first();
  await expect.poll(()=>first.evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length)).toBe(2);
  await list.evaluate(el=>{(el as HTMLElement).style.maxWidth="32rem";});
  await expect.poll(()=>first.evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length)).toBe(1);
  await list.evaluate(el=>{(el as HTMLElement).style.removeProperty("max-width");});
  await page.addStyleTag({content:"html {font-size: 200% !important;}"});
  await expect.poll(()=>first.evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length)).toBe(1);
  await noPageOverflow(page);
  await page.goto(sample);
  await expect(page.locator("table:visible")).toHaveCount(1);
  await page.addStyleTag({content:"html {font-size: 200% !important;}"});
  await expect(page.locator("table:visible")).toHaveCount(0);
  await expect(page.locator(".ds-mobile-cards:visible")).toHaveCount(1);
  await noPageOverflow(page);
  await page.goto(earlier);
  const navigation=page.getByRole("navigation",{name:"Related experience"});
  await expect.poll(()=>navigation.evaluate(el=>{const link=el.querySelector("a")!;return Math.abs(link.getBoundingClientRect().width-el.getBoundingClientRect().width)<2;})).toBeTruthy();
});


test("foundation samples keep their names, values and explanations together",async({page})=>{
  await page.goto("/design-system/colours");
  const core=page.locator("dl[aria-label='Core colours']");
  await expect(core.locator(".ds-reference-row")).toHaveCount(5);
  const canvas=core.locator(".ds-reference-row").first();
  await expect(canvas.locator("dt")).toHaveText("Canvas");
  await expect(canvas.locator("dd")).toContainText("--bg-primary");
  await expect(canvas.locator("dd")).toContainText("#faf9f6");
  await expect(canvas.locator("dd")).toContainText("Default page and component background.");
  await expect(canvas.locator(".ds-swatch-colour")).toHaveAttribute("aria-hidden","true");
  await expect(canvas.locator(".ds-swatch-colour")).toBeVisible();
  await expect(core.locator(".ds-reference-row").nth(1)).toHaveCSS("border-top-width","1px");
  await noPageOverflow(page);
  await page.goto("/design-system/typography");
  const samples=page.locator("dl[aria-label='Type examples'] .ds-reference-row");
  await expect(samples).toHaveCount(8);
  await expect(samples.first().locator("dt")).toHaveText("Page title");
  await expect(samples.first().locator("dd")).toContainText("Product-minded Software Engineer");
  await noPageOverflow(page);
});


test("layout standards are specific and linked to real compositions",async({page})=>{
  await page.goto("/design-system/layout");
  for(const name of ["Page layout","Responsive rules","Interaction and motion","Acceptance checks"]){
    await expect(page.getByRole("heading",{name,exact:true})).toBeVisible();
  }
  await page.locator("summary").filter({hasText:"Viewport and container rules"}).click();
  await page.locator("summary").filter({hasText:"Interaction and motion rules"}).click();
  await page.locator("summary").filter({hasText:"Responsive acceptance criteria"}).click();
  const viewport=page.locator("dl[aria-label='Viewport breakpoints']");
  await expect(viewport).toContainText("360px high or less");
  const containers=page.locator("dl[aria-label='Container breakpoints']");
  await expect(containers).toContainText("50rem or more");
  await expect(page.locator("dl[aria-label='Interaction and motion rules']")).toContainText("180ms");
  await expect(page.locator("dl[aria-label='Responsive acceptance criteria']")).toContainText("0.12em");
  const targets=page.locator(".ds-button:visible, .app-link:visible, .ds-primary-nav a:visible, .portfolio-footer__social:visible, .ds-disclosure summary:visible");
  expect(await targets.evaluateAll(els=>els.filter(el=>{const r=el.getBoundingClientRect();return r.width<44||r.height<44;}).map(el=>el.textContent))).toEqual([]);
  await page.goto("/design-system/layout#responsive");
  await expect(page.locator("#responsive-heading")).toBeFocused();
  await expect.poll(()=>page.evaluate(()=>document.getElementById("responsive-heading")!.getBoundingClientRect().top>=document.querySelector(".portfolio-site__header")!.getBoundingClientRect().bottom-1)).toBeTruthy();
  await page.getByRole("link",{name:"article layout",exact:true}).click();
  await expect(page).toHaveURL(/\/experience\/relocation$/);
  await noPageOverflow(page);
});

test("user text spacing overrides preserve route content and reflow",async({page})=>{
  test.setTimeout(90000);
  for(const route of ["/","/experience",move,sample,"/design-system/colours","/design-system/layout"]){
    await page.goto(route);
    await page.addStyleTag({content:"*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}"});
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    await expect(page.getByRole("navigation",{name:"Portfolio navigation"}).getByRole("link",{name:"Experience",exact:true})).toBeVisible();
    await noPageOverflow(page);
  }
});

test("short viewports and reduced motion preserve usable navigation",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/#about");
  const header=page.locator(".portfolio-site__header");
  const navLink=page.getByRole("navigation",{name:"Portfolio navigation"}).getByRole("link",{name:"About",exact:true});
  await expect(page.locator("html")).toHaveCSS("scroll-behavior","smooth");
  expect(await navLink.evaluate(el=>parseFloat(getComputedStyle(el).transitionDuration))).toBeCloseTo(.18,3);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator("html")).toHaveCSS("scroll-behavior","auto");
  expect(await navLink.evaluate(el=>parseFloat(getComputedStyle(el).transitionDuration))).toBeLessThan(.01);
  await page.setViewportSize({width:page.viewportSize()!.width,height:256});
  await expect(header).toHaveCSS("position","static");
  await expect(page.locator("html")).toHaveCSS("scroll-padding-top","0px");
  await noPageOverflow(page);
});


test("foundation diagrams and live examples use the shared components and adapt to width",async({page})=>{
  await page.goto("/design-system/layout");
  await expect(page.locator("#layout .ds-proportion-row")).toHaveCount(3);
  await expect(page.locator("#motion .ds-proportion-row")).toHaveCount(2);
  const preview=page.locator(".ds-live-comparison");
  const comparison=page.getByRole("group",{name:"Comparison preview width"});
  await expect(comparison.getByRole("button",{name:"Available width"})).toHaveAttribute("aria-pressed","true");
  const wide=await preview.evaluate(el=>el.clientWidth>=36*parseFloat(getComputedStyle(document.documentElement).fontSize));
  await expect(preview.locator("table:visible")).toHaveCount(wide?1:0);
  await comparison.getByRole("button",{name:"Compact",exact:true}).click();
  await expect(preview.locator("table:visible")).toHaveCount(0);
  await expect(preview.locator(".ds-mobile-cards:visible")).toHaveCount(1);
  await comparison.getByRole("button",{name:"Available width"}).click();
  await expect(preview.locator("table:visible")).toHaveCount(wide?1:0);
  const toggle=page.getByRole("button",{name:"Toggle example"});
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed","true");
  await expect(page.getByRole("status").filter({hasText:"Example state: Selected"})).toBeVisible();
  await page.getByRole("link",{name:"Try destination cue"}).click();
  await expect(page.locator("#destination-example-heading")).toBeFocused();
  const reading=page.getByRole("group",{name:"Reading preview"});
  const readingText=page.locator(".ds-reading-preview p").first();
  const standard=await readingText.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  const larger=reading.getByRole("button",{name:"200% text"});
  await larger.click();
  await expect(larger).toHaveAttribute("aria-pressed","true");
  await expect.poll(()=>readingText.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeCloseTo(standard*2);
  await noPageOverflow(page);
  const spaced=reading.getByRole("button",{name:"Text spacing"});
  await spaced.click();
  await expect(spaced).toHaveAttribute("aria-pressed","true");
  await expect.poll(()=>readingText.evaluate(el=>parseFloat(getComputedStyle(el).letterSpacing))).toBeGreaterThan(0);
  await noPageOverflow(page);
});


test("editorial primary text and tighter headings preserve the shared typography rules",async({page})=>{
  await page.goto("/");
  const title=page.getByRole("heading",{name:"Luke Weller",exact:true});
  const section=page.getByRole("heading",{name:"Selected projects",exact:true});
  await expect(title).toHaveCSS("color","rgb(25, 35, 47)");
  await expect(section).toHaveCSS("color","rgb(25, 35, 47)");
  for(const heading of [title,section]){
    const metrics=await heading.evaluate(el=>{const css=getComputedStyle(el);return {font:parseFloat(css.fontSize),tracking:parseFloat(css.letterSpacing)};});
    expect(metrics.tracking/metrics.font).toBeCloseTo(-.015,3);
  }
  const itemTracking=await page.locator(".portfolio-card__title").first().evaluate(el=>getComputedStyle(el).letterSpacing);
  expect(itemTracking==="normal"||parseFloat(itemTracking)===0).toBeTruthy();
  await page.addStyleTag({content:"*{letter-spacing:.12em!important}"});
  await expect.poll(()=>title.evaluate(el=>{const css=getComputedStyle(el);return parseFloat(css.letterSpacing)/parseFloat(css.fontSize);})).toBeCloseTo(.12,3);
  await noPageOverflow(page);
});

test("editorial details have a shared reading track and wider evidence",async({page})=>{
  for(const route of [detail,earlier,move,"/about",sample]){
    await page.goto(route);
    const article=page.locator("main > article");
    await expect(article.getByRole("heading",{level:1})).toBeVisible();
    await expect(article.locator(".ds-page-header .ds-text--lead")).toBeVisible();
    const geometry=()=>article.evaluate(el=>{
      const header=el.querySelector<HTMLElement>(".ds-page-header")!;
      const first=el.querySelector<HTMLElement>(":scope > .ds-section")!;
      const heading=first.querySelector<HTMLElement>(":scope > .ds-heading")!;
      const nav=el.previousElementSibling!;
      const a=el.getBoundingClientRect(),h=header.getBoundingClientRect(),f=first.getBoundingClientRect(),t=heading.getBoundingClientRect(),n=nav.getBoundingClientRect();
      return {
        aligned:Math.abs(h.left-t.left)<1&&Math.abs(h.right-t.right)<1&&Math.abs(h.left-n.left)<1,
        centred:Math.abs((a.left+a.right)-(h.left+h.right))<1,
        contained:h.width<=a.width+1,
        opening:h.top-n.bottom,
        gap:f.top-h.bottom,
        border:getComputedStyle(first).borderTopWidth,
        wide:a.width-h.width
      };
    });
    await expect.poll(async()=>{const g=await geometry();return g.aligned&&g.centred&&g.contained&&g.opening>=31&&g.gap>=31&&g.border==="0px";}).toBeTruthy();
    if(page.viewportSize()!.width>=900)expect((await geometry()).wide).toBeGreaterThan(80);
    await noPageOverflow(page);
  }
  const figure=page.locator("article .ds-figure").first();
  await expect(figure).toBeVisible();
  const widths=await page.locator("main > article").evaluate(el=>{
    const reading=el.querySelector(".ds-page-header")!.getBoundingClientRect();
    const evidence=el.querySelector(".ds-figure")!.getBoundingClientRect();
    return {reading:reading.width,evidence:evidence.width};
  });
  expect(widths.evidence+1).toBeGreaterThanOrEqual(widths.reading);
  if(page.viewportSize()!.width>=900)expect(widths.evidence-widths.reading).toBeGreaterThan(80);
  await page.goto("/work");
  await expect(page.locator("main > article")).toHaveCount(0);
  await expect(page.locator(".ds-page-header--archive")).toBeVisible();
});


test("library examples keep local state and walkthrough headings are correctly nested",async({page})=>{
  await page.goto("/design-system/atoms");
  await page.getByRole("button",{name:"Primary action",exact:true}).click();
  await expect(page.getByRole("status")).toHaveText("Sample interaction: Primary action selected. Toggle: Not selected.");
  await page.getByRole("button",{name:"Toggle selected",exact:true}).click();
  await expect(page.getByRole("button",{name:"Toggle selected",exact:true})).toHaveAttribute("aria-pressed","true");
  await expect(page.getByRole("status")).toContainText("Toggle: Selected");
  await page.goto("/design-system/molecules");
  await page.getByRole("button",{name:"Professional",exact:true}).click();
  await expect(page.getByRole("status")).toHaveText("Selected filter: Professional");
  await page.goto("/design-system/organisms");
  const demo=page.getByRole("region",{name:"Interactive simulation"});
  await expect(demo.getByRole("heading",{name:"Try the workflow",level:3})).toBeVisible();
  await expect(demo.getByRole("heading",{name:"Understand",level:4})).toBeVisible();
  await demo.getByRole("button",{name:"Next",exact:true}).click();
  await expect(demo.getByRole("heading",{name:"Validate",level:4})).toBeVisible();
  await page.goto(sample);
  const studyDemo=page.getByRole("region",{name:"Interactive simulation"});
  await expect(studyDemo.getByRole("heading",{name:"Try the workflow",level:2})).toBeVisible();
  await expect(studyDemo.getByRole("heading",{level:3})).toBeVisible();
  const internal=page.getByRole("link",{name:"← Projects",exact:true});
  await expect(internal).toHaveAttribute("href","/work");
  await noPageOverflow(page);
});
