# SaaS 多租戶多應用身份平臺前端E2E一致性

[English](README.md) | [简体中文](README.zh-CN.md) | 繁體中文 | [日本語](README.ja.md)

同一套 Playwright 用例，引數化三個前端地址（react/vue/nextjs）——驗證三端互動、狀態與異常路徑對使用者不可區分（ADR-0030）。

本倉為《（書稿資訊待補）》案例（待補）的可執行配套工程，是書稿程式碼塊的 **source of truth**。

## 快速開始

```bash
# 前置：node + npm（依赖一律走 npmmirror）
npm install --registry=https://registry.npmmirror.com           # 安装依赖
npx --no tsc --noEmit          # L3 类型
npx --no playwright test       # L4 e2e parity suite（react/vue/nextjs 参数化）
```

## 功能特性

按特性分點描述核心功能（見 `docs/functions/function-tree.md`）。

## 技術棧

| 技術 | 版本 |
| :--- | :--- |
| Playwright / TypeScript | ^1.63.0 / ^7.0.2（package.json 釘版） |

> 依賴版本與 `version-lock.json` 的 `version_lock` 一致，不引入 lock 外的庫。

## 配套書籍及章節對映

| 章 | 主題 | 對應原始檔 |
| :--- | :--- | :--- |
| （待補） | | |

## 快速連結

- [CLAUDE.md](CLAUDE.md) — 開發約定與編碼規範
- [系統架構.md](docs/ARCHITECTURE.md) — 結構 / 邊界 / 資料流 / 決策
- [功能規格.md](docs/functions/function-tree.md) — 功能名稱、描述與驗收標準
- [未來開發計劃](PLAN.md) — 待辦與迭代方向
- [更新日誌](CHANGELOG.md) — 版本變更記錄
