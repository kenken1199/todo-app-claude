'use client'

import { useTransition, useRef, useState } from 'react'
import { addTodo } from '@/lib/actions'

export default function AddTodoForm() {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')
  const ref = useRef<HTMLFormElement>(null)

  async function handleSubmit(formData: FormData) {
    setError('')
    startTransition(async () => {
      const result = await addTodo(formData)
      if (result?.error) {
        setError(result.error)
      } else {
        ref.current?.reset()
      }
    })
  }

  return (
    <div className="add-wrapper">
      <form ref={ref} action={handleSubmit} className="add-form">
        <input
          name="title"
          type="text"
          required
          placeholder="新しいタスクを追加..."
          className="add-input"
          disabled={isPending}
        />
        <button type="submit" disabled={isPending} className="add-btn">
          {isPending ? (
            <span className="spinner" />
          ) : (
            <span>＋</span>
          )}
        </button>
      </form>
      {error && <p className="add-error">{error}</p>}

      <style jsx>{`
        .add-wrapper {
          margin-bottom: 28px;
        }

        .add-form {
          display: flex;
          gap: 10px;
        }

        .add-input {
          flex: 1;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 13px;
          padding: 15px 18px;
          color: var(--text-primary);
          font-size: 15px;
          font-family: var(--font-body);
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }

        .add-input::placeholder {
          color: var(--text-muted);
        }

        .add-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-glow);
        }

        .add-input:disabled {
          opacity: 0.6;
        }

        .add-btn {
          width: 52px;
          height: 52px;
          flex-shrink: 0;
          background: var(--accent);
          border: none;
          border-radius: 13px;
          color: white;
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(124, 108, 252, 0.35);
          transition: opacity 0.15s, transform 0.1s, box-shadow 0.15s;
        }

        .add-btn:hover:not(:disabled) {
          opacity: 0.88;
          transform: translateY(-1px);
          box-shadow: 0 6px 28px rgba(124, 108, 252, 0.45);
        }

        .add-btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .add-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
          display: inline-block;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .add-error {
          margin-top: 8px;
          font-size: 13px;
          color: var(--danger);
          padding-left: 4px;
        }
      `}</style>
    </div>
  )
}
