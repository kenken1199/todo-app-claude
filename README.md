# Todo App — Next.js + Supabase

Next.js App Router + Supabase + Server Actions で構築したTodoアプリ。

## 技術スタック

- **Next.js 16** (App Router)
- **Supabase** (PostgreSQL + 認証)
- **@supabase/ssr** (Server Component対応クライアント)
- **TypeScript**
- **Tailwind CSS**

## セットアップ

### 1. Supabaseプロジェクト作成

1. [supabase.com](https://supabase.com) でアカウント作成・プロジェクト作成
2. **Authentication → Providers → Email** を有効化
3. **SQL Editor** で `supabase-setup.sql` を実行

### 2. 環境変数設定

```bash
cp .env.local.example .env.local
```

`.env.local` を編集:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxx...
```

値は **Supabase ダッシュボード → Settings → API** から取得。

### 3. 起動

```bash
npm install
npm run dev
```

http://localhost:3000 を開く。

## 機能

| 機能 | 説明 |
|------|------|
| メール登録・ログイン | Supabase Email認証 |
| 認証ガード | Middleware で未ログインを/loginへリダイレクト |
| Todo追加 | Server Action `addTodo` |
| 完了/未完了切替 | Server Action `toggleTodo` |
| Todo削除 | Server Action `deleteTodo` |
| ユーザー分離 | RLS (Row Level Security) |

## ディレクトリ構成

```
app/
├── page.tsx              # メイン画面 (Server Component)
├── login/page.tsx
├── signup/page.tsx
└── auth/callback/route.ts
components/
├── AuthForm.tsx          # 認証フォーム
├── AddTodoForm.tsx       # 追加フォーム
└── TodoList.tsx          # Todo一覧
lib/
├── actions.ts            # Server Actions (CRUD + 認証)
├── types.ts
└── supabase/
    ├── client.ts         # ブラウザ用
    └── server.ts         # サーバー用
middleware.ts             # セッション管理
supabase-setup.sql        # DB初期化SQL
```
