# フリードリヒ・ニーチェ | Portfolio

19世紀ドイツの哲学者・詩人フリードリヒ・ニーチェの生涯、著作、思想を紹介するシングルページのポートフォリオサイトです。

## 機能

- **About** — 略歴と人物像
- **Works** — 主要著作の紹介
- **Philosophy Hub** — 思想のテーマ別ガイド
- **Quotes** — 名言・抜粋
- **Timeline** — 年表

## 技術スタック

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- 素の CSS（コンポーネント単位のスタイル）

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバー（http://localhost:5173）
npm run dev

# 本番ビルド
npm run build

# ビルド結果のプレビュー
npm run preview

# ESLint
npm run lint
```

## プロジェクト構成

```
src/
├── components/   # UI コンポーネント（Header, Hero, About など）
├── data/         # テキスト・哲学テーマなどのコンテンツ
├── assets/       # 画像などの静的アセット
├── App.jsx
└── main.jsx
public/           # favicon など
```

コンテンツの文言やデータは `src/data/` を編集してください。

## ライセンス

このプロジェクトは学習・ポートフォリオ用途です。肖像画など第三者の素材を利用している場合は、各クレジット表記に従ってください。
>>>>>>> 46127ba (Initial commit: Nietzsche portfolio site with README)
