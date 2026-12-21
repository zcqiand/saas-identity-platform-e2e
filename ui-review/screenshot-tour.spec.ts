// 截图审核 tour（批①，设计 2026-12-21 §5.2）。单测试函数 × 四 project。
// manifest 只收路由级页面；slug==="login" 特殊处理（登录前截）；整个 tour 只登录一次。
// 会话失效守卫：落回 /login 即 fail-fast（设计 Review Focus 2），不留假截图。
// 截图名=功能子项编号+序号（manifest id，2026-12-21 人裁），落 _work/screenshots/web/<stack>/
// （工作集，gitignore）；teardown 分发正式件进各栈仓 docs/screenshots/。非门禁件。
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test, type Page } from "@playwright/test";
import { loginViaUi } from "../tests/helpers";
import manifestJson from "./manifest.json";
import {
  isSessionLost,
  pageShotStem,
  stateShotStem,
  type ManifestPage,
  type ManifestStep,
} from "./gallery";

const SHOTS_ROOT = resolve(__dirname, "../_work/screenshots/web");

/** 本轮完成标记（终审 I-1 分发门控）：测试体末尾写、开跑先清——
 *  缺标记栈 teardown 不分发（失败轮 _work 同桩旧图不得回流正式区）。 */
const COMPLETE_MARKER = ".complete";

/** goto 后的两段退化等待（设计 Review Focus 1）：networkidle 尽等，锚可见兜底，
 *  都超时也照截——宁可晚截不截白屏，白屏由画廊人工审发现。 */
async function settle(page: Page): Promise<void> {
  await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
  await page
    .locator("main, [data-fn]")
    .first()
    .waitFor({ state: "visible", timeout: 10_000 })
    .catch(() => {});
}

async function shot(page: Page, dir: string, file: string): Promise<void> {
  // animations:"disabled"：有限动画（Material MatDialog fade-in 等）快进到终态，
  // 防中间帧截图——首航实锤 angular tenants__modal 半透明花影（react/vue 无动画
  // 单端幸存），锚「可见」判定不看 opacity 挡不住 fade-in。
  await page.screenshot({ path: resolve(dir, file), fullPage: true, animations: "disabled" });
}

async function shotPage(page: Page, dir: string, p: ManifestPage): Promise<void> {
  await page.goto(p.route);
  await settle(page);
  if (isSessionLost(page.url())) {
    throw new Error(`会话失效，中止截图（见 ${p.slug}）`);
  }
  await shot(page, dir, `${pageShotStem(p)}.png`);
}

/** 声明式状态步执行器：click/fill 的 target 均为 data-fn 值（设计 §3 锚纪律）。 */
async function applyStep(page: Page, s: ManifestStep): Promise<void> {
  if (s.click !== undefined) {
    await page.click(`[data-fn="${s.click}"]`);
  } else if (s.goto !== undefined) {
    await page.goto(s.goto);
    await settle(page);
  } else if (s.press !== undefined) {
    await page.keyboard.press(s.press);
  } else if (s.fill !== undefined) {
    await page.fill(`[data-fn="${s.fill.selector}"]`, s.fill.value);
  }
}

test("screenshot tour", async ({ page }, testInfo) => {
  const stackDir = resolve(SHOTS_ROOT, testInfo.project.name);
  mkdirSync(stackDir, { recursive: true });
  rmSync(join(stackDir, COMPLETE_MARKER), { force: true }); // 开跑先清上轮标记

  // 登录页（登录前）——manifest 首项 slug=login；文件名同走 manifest id（M01.F04.I03-01）
  const loginPage = manifestJson.pages.find((p) => p.slug === "login") ?? {
    route: "/login",
    name: "登录页",
    slug: "login",
    states: [],
  };
  await page.goto("/login");
  await settle(page);
  await shot(page, stackDir, `${pageShotStem(loginPage)}.png`);

  // 整个 tour 只登录一次
  await loginViaUi(page);

  for (const p of manifestJson.pages) {
    if (p.slug === "login") continue;
    await shotPage(page, stackDir, p);
    for (const st of p.states) {
      await page.goto(p.route); // 每状态前复位页面
      await settle(page);
      for (const s of st.steps) {
        await applyStep(page, s);
      }
      await settle(page);
      // 状态截步同款会话守卫（终审 I-2）：守卫此前只盖页面截图，press/fill-only
      // 状态登记时会把登录页当正式件截下。
      if (isSessionLost(page.url())) {
        throw new Error(`会话失效，中止截图（${p.slug}/${st.key}）`);
      }
      await shot(page, stackDir, `${stateShotStem(p, st)}.png`);
    }
  }
  // 本轮全部截图走完才写完成标记（终审 I-1 分发门控）
  writeFileSync(join(stackDir, COMPLETE_MARKER), testInfo.project.name);
});
