import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : 2,
  timeout: 45_000,
  globalTimeout: 7 * 60_000,
  reporter: "line",
  updateSnapshots: "none",
  snapshotPathTemplate: "{testDir}/__snapshots__/{projectName}/{arg}{ext}",
  use: {
    baseURL:"http://127.0.0.1:4173",
    reducedMotion:"reduce",
    colorScheme:"dark",
    trace:"retain-on-failure",
    screenshot:"only-on-failure",
  },
  projects:[
    {name:"chromium-desktop",use:{browserName:"chromium",viewport:{width:1365,height:900},deviceScaleFactor:1}},
    {name:"chromium-320",use:{browserName:"chromium",viewport:{width:320,height:800},deviceScaleFactor:1,hasTouch:true,isMobile:true}},
    {name:"webkit-mobile",use:{...devices["iPhone 13"],browserName:"webkit",reducedMotion:"reduce"}},
  ],
  webServer:{
    command:"node scripts/serve-built-portfolio.mjs",
    url:"http://127.0.0.1:4173",
    reuseExistingServer:!process.env.CI,
    timeout:30_000,
  },
});
