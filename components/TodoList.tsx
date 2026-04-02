'use client'

import { useTransition } from 'react'
import { toggleTodo, deleteTodo } from '@/lib/actions'
import type { Todo } from '@/lib/types'

export default function TodoList({ todos }: { todos: Todo[] }) {
  const [isPending, startTransition] = useTransition()

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">○</div>
        <p className="empty-title">タスクはまだありません</p>
        <p className="empty-sub">上のフォームから最初のタスクを追加しましょう</p>

        <style jsx>{`
          .empty-state {
            text-align: center;
            padding: 64px 0;
          }
          .empty-icon {
            font-size: 40px;
            color: var(--text-muted);
            margin-bottom: 16px;
            opacity: 0.4;
          }
          .empty-title {
            font-family: 'Syne', sans-serif;
            font-size: 17px;
            font-weight: 600;
            color: var(--text-secondary);
            margin-bottom: 6px;
          }
          .empty-sub {
            font-size: 13px;
            color: var(--text-muted);
          }
        `}</style>
      </div>
    )
  }

  const pending = todos.filter((t) => !t.is_completed)
  const done = todos.filter((t) => t.is_completed)

  return (
    <div className="list-wrapper">
      {pending.length > 0 && (
        <section className="section">
          <h2 className="section-label">未完了 · {pending.length}</h2>
          <ul className="todo-list">
            {pending.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                isPending={isPending}
                onToggle={() =>
                  startTransition(async () => { await toggleTodo(todo.id, todo.is_completed) })
                }
                onDelete={() =>
                  startTransition(async () => { await deleteTodo(todo.id) })
                }
              />
            ))}
          </ul>
        </section>
      )}

      {done.length > 0 && (
        <section className="section">
          <h2 className="section-label done-label">完了 · {done.length}</h2>
          <ul className="todo-list">
            {done.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                isPending={isPending}
                onToggle={() =>
                  startTransition(async () => { await toggleTodo(todo.id, todo.is_completed) })
                }
                onDelete={() =>
                  startTransition(async () => { await deleteTodo(todo.id) })
                }
              />
            ))}
          </ul>
        </section>
      )}

      <style jsx>{`
        .list-wrapper {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .section-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
          padding-left: 4px;
          margin-bottom: 4px;
        }

        .done-label {
          color: var(--text-muted);
          opacity: 0.6;
        }

        .todo-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
      `}</style>
    </div>
  )
}

function TodoItem({
  todo,
  isPending,
  onToggle,
  onDelete,
}: {
  todo: Todo
  isPending: boolean
  onToggle: () => void
  onDelete: () => void
}) {
  const date = new Date(todo.created_at).toLocaleDateString('ja-JP', {
    month: 'numeric',
    day: 'numeric',
  })

  return (
    <li className={`todo-item ${todo.is_completed ? 'done' : ''}`}>
      <button
        onClick={onToggle}
        disabled={isPending}
        className={`check-btn ${todo.is_completed ? 'checked' : ''}`}
        aria-label={todo.is_completed ? '未完了に戻す' : '完了にする'}
      >
        {todo.is_completed && (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
            <path
              d="M1 4L4 7L10 1"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <div className="todo-content">
        <span className="todo-title">{todo.title}</span>
        <span className="todo-date">{date}</span>
      </div>

      <button
        onClick={onDelete}
        disabled={isPending}
        className="delete-btn"
        aria-label="削除"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M2 2L12 12M12 2L2 12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <style jsx>{`
        .todo-item {
          display: flex;
          align-items: center;
          gap: 14px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 15px 16px;
          transition: border-color 0.2s, background 0.2s;
        }

        .todo-item:hover {
          border-color: var(--text-muted);
        }

        .todo-item.done {
          background: var(--surface);
          border-color: var(--border);
          opacity: 0.55;
        }

        .check-btn {
          width: 24px;
          height: 24px;
          border-radius: 7px;
          flex-shrink: 0;
          border: 2px solid var(--border);
          background: transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s;
        }

        .check-btn:hover:not(:disabled) {
          border-color: var(--accent);
          background: var(--accent-soft);
        }

        .check-btn.checked {
          background: var(--accent);
          border-color: var(--accent);
          box-shadow: 0 0 10px rgba(124, 108, 252, 0.4);
        }

        .check-btn:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .todo-content {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .todo-title {
          font-size: 15px;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          transition: color 0.15s;
        }

        .done .todo-title {
          color: var(--text-muted);
          text-decoration: line-through;
        }

        .todo-date {
          font-size: 11px;
          color: var(--text-muted);
        }

        .delete-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 5px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.15s, background 0.15s;
          flex-shrink: 0;
        }

        .delete-btn:hover:not(:disabled) {
          color: var(--danger);
          background: rgba(248, 113, 113, 0.1);
        }

        .delete-btn:disabled {
          cursor: not-allowed;
          opacity: 0.4;
        }
      `}</style>
    </li>
  )
}
