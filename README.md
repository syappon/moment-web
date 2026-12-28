# moment-web

音楽サークル moment の公式サイト。main に入ると、GitHub Pages に自動で公開されます。

公開先: https://syappon.github.io/moment-web/

## 内容を変える

文章やリンクは `src/data/` にまとまっています。

| 変えたいもの | ファイル |
|---|---|
| 作品、曲、BOOTH の URL | `src/data/releases.ts` |
| メンバーと SNS | `src/data/artists.ts` |
| 写真と並び順 | `src/data/photos.ts`（画像は `src/assets/photos/`） |
| Googleフォームの URL、サイトの説明 | `src/data/site.ts` |

- BOOTH の URL（`boothUrl`）が空の間は「準備中」と表示されます。
- Googleフォームの URL（`contactFormUrl`）が空の間は、問い合わせの欄とメニューが出ません。
- 新しい作品は `releases.ts` の先頭に足します。トップページには先頭の作品が出て、作品ページは自動でできます。
- トップの「momentについて」の文章だけは `src/pages/index.astro` にあります。
- 人の顔や車のナンバーが読める写真は、ぼかしてから入れてください。

## 手元で動かす

```bash
npm install
npm run dev
```

公開前の点検（リンク切れ、タイトルや説明の欠け、構造化データなど）:

```bash
npm run build && npm run check
```

ロゴやトップの写真を変えたら、`node scripts/make-images.mjs` で共有カードの画像を作り直します。

## 独自ドメインにする

1. `astro.config.mjs` の `site` を `https://新しいドメイン`、`base` を `/` に変える
2. GitHub の Settings → Pages → Custom domain にドメインを入れ、表示される案内どおりに DNS を設定する
3. Enforce HTTPS をオンにする
4. Search Console に新しいドメインを登録する
5. syappon-web の WORKS ページの埋め込み先（`works.php`、`en/works.php`、`nginx/default.conf` の `frame-src`）を新しいドメインに変える

以前の `syappon.github.io/moment-web/` へのアクセスは、GitHub が新しいドメインに転送します。

## 埋め込み用の小画面

`/embed/` は、ほかのサイトに iframe で置くためのページです。高さは自由に決められます（360px 以上がおすすめ）。
