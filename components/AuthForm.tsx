'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { signIn, signUp } from '@/lib/actions'

type Props = {
  mode: 'login' | 'signup'
}

export default function AuthForm({ mode }: Props) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  const isLogin = mode === 'login'

  async function handleSubmit(formData: FormData) {
    setError('')
    setMessage('')
    startTransition(async () => {
      const result = isLogin ? await signIn(formData) : await signUp(formData)
      if (result?.error) setError(result.error)
      if ('message' in result && result.message) setMessage(result.message)
    })
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <div className="logo-icon">✦</div>
          <span className="logo-text">Todo</span>
        </div>

        <h1 className="auth-title">
          {isLogin ? 'おかえりなさい' : 'はじめましょう'}
        </h1>
        <p className="auth-subtitle">
          {isLogin
            ? 'アカウントにログインしてください'
            : '無料でアカウントを作成'}
        </p>

        <form action={handleSubmit} className="auth-form">
          <div className="field">
            <label className="field-label">メールアドレス</label>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="field-input"
            />
          </div>

          <div className="field">
            <label className="field-label">パスワード</label>
            <input
              name="password"
              type="password"
              required
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              placeholder="••••••••"
              minLength={6}
              className="field-input"
            />
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {message && <div className="alert alert-success">{message}</div>}

          <button
            type="submit"
            disabled={isPending}
            className="btn-primary"
          >
            {isPending ? '処理中...' : isLogin ? 'ログイン' : 'アカウント作成'}
          </button>
        </form>

        <p className="auth-footer">
          {isLogin ? 'アカウントをお持ちでない方は' : 'すでにアカウントをお持ちの方は'}{' '}
          <Link href={isLogin ? '/signup' : '/login'} className="auth-link">
            {isLogin ? '新規登録' : 'ログイン'}
          </Link>
        </p>
      </div>

      <style jsx>{`
        .auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .auth-card {
          width: 100%;
          max-width: 400px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .auth-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 32px;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          background: var(--accent);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          color: white;
          box-shadow: 0 0 20px var(--accent-glow);
        }

        .logo-text {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 20px;
          color: var(--text-primary);
        }

        .auth-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 26px;
          color: var(--text-primary);
          margin-bottom: 6px;
        }

        .auth-subtitle {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 32px;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .field-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .field-input {
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px 14px;
          color: var(--text-primary);
          font-size: 15px;
          font-family: var(--font-body);
          transition: border-color 0.15s, box-shadow 0.15s;
          outline: none;
          width: 100%;
        }

        .field-input::placeholder {
          color: var(--text-muted);
        }

        .field-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-glow);
        }

        .alert {
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 13px;
        }

        .alert-error {
          background: rgba(248, 113, 113, 0.1);
          border: 1px solid rgba(248, 113, 113, 0.3);
          color: var(--danger);
        }

        .alert-success {
          background: rgba(74, 222, 128, 0.1);
          border: 1px solid rgba(74, 222, 128, 0.3);
          color: var(--success);
        }

        .btn-primary {
          margin-top: 8px;
          background: var(--accent);
          color: white;
          border: none;
          border-radius: 10px;
          padding: 13px;
          font-size: 15px;
          font-weight: 600;
          font-family: var(--font-body);
          cursor: pointer;
          transition: opacity 0.15s, transform 0.1s, box-shadow 0.15s;
          box-shadow: 0 0 20px var(--accent-glow);
        }

        .btn-primary:hover:not(:disabled) {
          opacity: 0.9;
          transform: translateY(-1px);
          box-shadow: 0 4px 24px rgba(124, 108, 252, 0.35);
        }

        .btn-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .auth-footer {
          margin-top: 24px;
          text-align: center;
          font-size: 13px;
          color: var(--text-secondary);
        }

        .auth-link {
          color: var(--accent);
          text-decoration: none;
          font-weight: 500;
        }

        .auth-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  )
}
