# SaaS マルチテナント・マルチアプリケーション ID プラットフォーム フロントエンド E2E 整合性

[English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | 日本語

同一の Playwright ケースを 3 つのフロントエンド URL（react/vue/nextjs）へパラメータ化し、インタラクション・状態・異常系パスが 3 実装間でユーザーから見て区別できないことを検証します（ADR-0030）。

本リポジトリは『（書籍情報未定）』のケース（未定）の実行可能な伴走プロジェクトであり、書籍コードブロックの **source of truth** です。

## クイックスタート

```bash
# 前提：node + npm（依存はすべて npmmirror 経由）
npm install --registry=https://registry.npmmirror.com           # 依存パッケージのインストール
npx --no tsc --noEmit          # L3 型チェック
npx --no playwright test       # L4 e2e parity suite（react/vue/nextjs をパラメータ化）
```

## 機能

コア機能を項目ごとに記述します（`docs/functions/function-tree.md` 参照）。

## 技術スタック

| 技術 | バージョン |
| :--- | :--- |
| Playwright / TypeScript | ^1.63.0 / ^7.0.2（package.json でピン留め） |

> 依存パッケージのバージョンは `version-lock.json` の `version_lock` と一致させており、lock 外のライブラリは導入しません。

## 関連書籍と章マッピング

| 章 | トピック | 対応ソースファイル |
| :--- | :--- | :--- |
| （未定） | | |

## クイックリンク

- [CLAUDE.md](CLAUDE.md) — 開発規約とコーディング規範
- [系统架构.md](docs/ARCHITECTURE.md) — 構成 / 境界 / データフロー / 意思決定
- [功能规格.md](docs/functions/function-tree.md) — 機能名・説明・受け入れ基準
- [今後の開発計画](PLAN.md) — TODO とイテレーション方針
- [更新履歴](CHANGELOG.md) — バージョン変更履歴
