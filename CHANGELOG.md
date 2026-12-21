# 更新日志

格式照 `v<MAJOR>.<MINOR>.<PATCH>-<YYYYMMDD>`（tag 即放行：全量回归绿后打 tag）。

历史版本（tag 底账，明细见 git log）：

- `v0.1.0-20260923`（2026-09-23）— chore(state): 2026-09-23 漂移——首个 tag 前 gate 收口（5.99 E2E_DATABASE_URL 同期）

## [Unreleased]

- fix(ui-review): **tour 截图 animations:"disabled"（2026-12-21 人工审出的指纹）**——angular `tenants__modal.png` 半透明花影：Material MatDialog fade-in 中间帧被截（react/vue 无动画单端幸存；settle 锚「可见」判定不看 opacity 挡不住）。screenshot 加 `animations:"disabled"` 快进有限动画到终态，angular 重跑验证弹窗终态清晰。lab e2e 同构同修。**兄弟仓同步清单**：lab-management-system-e2e 同形状。
- feat(ui-review): 截图审核批①——gallery 生成器（TDD）+ manifest + 四端截图 tour（独立 config，隔离主套件）+ globalTeardown 落盘 `_work/screenshots/gallery.html` 对照画廊（nextjs 基准）；docs/conventions/e2e-runtime.md 补 angular 行与 tour 运行法；tsconfig include ui-review。
- fix(e2e): L4 存量红收口（120/120）——2026-11-04 人工测试反馈批改了三端文案/形状但本基准未随批，红与截图批①无关：ui-parity 五页表头/按钮基准更新（Code→代码、Client ID→客户端 ID、创建成员/邀请成员/删除→添加成员/分配角色/编辑/移除成员、M04.F01.I01 DISPUTED 列集分歧消解转全等）；smoke-nav 角色页标题 角色权限→租户角色；session AC-1 登出先开用户菜单（`user-menu-trigger`）再点 M01.F04.I06。
- chore(rename): 系统显示名统一（suite 全家族批）——「实验室管理系统」→「建筑工程实验室管理系统」；「身份平台」名称位（标题/品牌/包描述/UI 标签）→「SaaS 多租户多应用身份平台」，行文短称保留。同批兄弟仓同节奏提交。
