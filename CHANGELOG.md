# 更新日志

格式照 `v<MAJOR>.<MINOR>.<PATCH>-<YYYYMMDD>`（tag 即放行：全量回归绿后打 tag）。

历史版本（tag 底账，明细见 git log）：

- `v0.1.0-20260923`（2026-09-23）— chore(state): 2026-09-23 漂移——首个 tag 前 gate 收口（5.99 E2E_DATABASE_URL 同期）

## [Unreleased]

- fix(ui-review): **终审修复波（I-1+I-2）**——①分发全绿门控 I-1：Playwright globalTeardown 在测试红/超时后照跑，失败轮 `_work` 同桩旧图会静默回流正式区（白名单挡不住同桩异容）；tour 测试体末尾写完成标记 `<stack>/.complete`、开跑先清，`copyShotsToRepos` 改返回 `{copied, skipped}`，缺标记栈跳过分发且**不清理正式区**（陈旧正式件保留原状待人工复核），原因进 skipped 并 teardown `console.warn` 暴露（repo-missing / src-missing / no-complete-marker 三态，连带消灭 alias 目录静默 no-op）；②会话守卫 I-2：`includes("/login")` 子串守卫抽纯函数 `isSessionLost`（按 pathname 精确匹配，/login-history 等业务路由不误伤），页面截图步与状态截图步共用——守卫此前只盖页面步，press/fill-only 状态登记时会把登录页当正式件截下。gallery.spec 增补 2 测试（标记门控 + isSessionLost 边界），12/12 绿。**兄弟仓同步清单**：lab-management-system-e2e 同形状（cff6528 已同批落地）。
- feat(ui-review): **manifest 扩 9 页全路由 + 截图升功能子项编号+序号 + 正式件分发进各栈仓（批①增补，2026-12-21 人裁三连）**——manifest 4 页扩 9 页全路由覆盖（login/tenants/members/roles/role-menus/applications/admin-users/admin-clients/client-menus，种子固定 UUID 路由；roles M00.F03.I02 新建角色态 + applications M00.F05.I02 订阅应用态新登记）；截图按**功能子项编号+序号**命名（用户两连追问收敛：F 级→I 子项级→子项编号+序号，如 M00.F01.I02-01.png）；teardown `copyShotsToRepos` 分发进各栈仓 `docs/screenshots/`（家族前缀=目录名去 -e2e）；gallery.shots 键 slug→命名桩。后续 c1932fb：分发改 manifest 桩白名单过滤——`_work` 陈旧 slug 桩不入正式区（正式区边界只认 manifest）。**兄弟仓同步清单**：lab-management-system-e2e 同形状（794d7db/842315d 已同批落地）。
- fix(ui-review): **tour 截图 animations:"disabled"（2026-12-21 人工审出的指纹）**——angular `tenants__modal.png` 半透明花影：Material MatDialog fade-in 中间帧被截（react/vue 无动画单端幸存；settle 锚「可见」判定不看 opacity 挡不住）。screenshot 加 `animations:"disabled"` 快进有限动画到终态，angular 重跑验证弹窗终态清晰。lab e2e 同构同修。**兄弟仓同步清单**：lab-management-system-e2e 同形状。
- feat(ui-review): 截图审核批①——gallery 生成器（TDD）+ manifest + 四端截图 tour（独立 config，隔离主套件）+ globalTeardown 落盘 `_work/screenshots/gallery.html` 对照画廊（nextjs 基准）；docs/conventions/e2e-runtime.md 补 angular 行与 tour 运行法；tsconfig include ui-review。
- fix(e2e): L4 存量红收口（120/120）——2026-11-04 人工测试反馈批改了三端文案/形状但本基准未随批，红与截图批①无关：ui-parity 五页表头/按钮基准更新（Code→代码、Client ID→客户端 ID、创建成员/邀请成员/删除→添加成员/分配角色/编辑/移除成员、M04.F01.I01 DISPUTED 列集分歧消解转全等）；smoke-nav 角色页标题 角色权限→租户角色；session AC-1 登出先开用户菜单（`user-menu-trigger`）再点 M01.F04.I06。
- chore(rename): 系统显示名统一（suite 全家族批）——「实验室管理系统」→「建筑工程实验室管理系统」；「身份平台」名称位（标题/品牌/包描述/UI 标签）→「SaaS 多租户多应用身份平台」，行文短称保留。同批兄弟仓同节奏提交。
