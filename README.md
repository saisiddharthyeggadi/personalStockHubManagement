# StockHub Management

倉庫備品管理システムのAngularアプリケーションです。

## 前提条件

- Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`（Angular CLI 22.3.0のpackage-lock指定）
- npm 8以降

## セットアップと起動

1. リポジトリをcloneし、プロジェクトルート（`stock-hub-management`）へ移動します。
2. 依存関係をインストールします。

   ```bash
   npm install
   ```

3. 開発サーバーを起動します。

   ```bash
   npm start
   ```

4. `http://localhost:4200/` を開きます。ルートは `/dashboard` へリダイファイルされます。

備品一覧は `/items`、備品詳細は `/items/:id`で表示します。出庫申請ページは `/requests/new?itemId=:id`で `itemId` を受け取ります。`/login` と `/forbidden` は共通レイアウト外、404画面は共通レイアウト内で表示します。

## 検証コマンド

```bash
npm run build
npm run lint
npm run test
```

Windows PowerShellで`npm`が実行ポリシーによりブロックされる場合は、`npm.cmd`に置き換えてください。STEP3の詳細設計書は[詳細設計書](./docs/step03/詳細設計書_STEP03.docx)、テスト仕様書とエビデンスは[テスト仕様書兼エビデンス](./docs/step03/テスト仕様書兼エビデンス_STEP03.xlsx)を参照してください。

## STEP進捗

| STEP | 状態 | 内容 |
|---|---|---|
| STEP1 | 完了 | 共通レイアウト／ダッシュボード |
| STEP2 | 完了 | SC-04静的備品一覧。検索等は表示のみ。テスト仕様書兼エビデンスは`docs/step02/テスト仕様書兼エビデンス_STEP02.xlsx`。画面幅確認はテスト項目に追加済み（実施状況は同シートを参照）。 |
| STEP3 | 完了 | 画面routing、備品詳細、エラー画面、全画面の空ページ |
| STEP4 | 未着手 | API連携 |
| STEP5 | 未着手 | 検索・ソート |
| STEP6〜STEP10 | 未着手 | 後続STEPの課題に従って実装 |
