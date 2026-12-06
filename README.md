# urban-estate-search: 賃貸物件の検索サイト（デモ）

**架空の賃貸物件の検索サイトです。物件・会社は実在しません。** 画面の下には常に「デモサイト」の帯が出ます。

制作：ミハトWEB制作

- 公開URL: https://urban-estate-search.vercel.app/
- 技術: Next.js 16（App Router）/ React 19 / TypeScript / Tailwind CSS 4
- 内容: エリア・家賃・間取りでの絞り込み、物件詳細ページ、お気に入り（ブラウザの localStorage に保存。ログインなし）。物件データは `src/data/properties.ts` の静的なダミーデータです。
- `scripts/seed.mjs` は、以前データベース（Supabase）を試したときの投入用の名残で、公開サイトでは使っていません。

## 動かし方

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開きます。公開用のビルドは `npm run build` です。

**English summary**

A demo rental-property search site built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. The properties are fictional; a "demo site" bar is always shown. Features: filtering by area, rent and floor plan; property detail pages; favourites saved in the browser's localStorage (no login). Data is static dummy data in `src/data/properties.ts`. `scripts/seed.mjs` is a leftover from an earlier Supabase experiment and is not used by the deployed site.

- Live demo: https://urban-estate-search.vercel.app/
- Run locally: `npm install` then `npm run dev` (http://localhost:3000)
