import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getTodos, signOut } from '@/lib/actions'
import TodoList from '@/components/TodoList'
import AddTodoForm from '@/components/AddTodoForm'

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const todos = await getTodos()
  const completed = (todos ?? []).filter((t) => t.is_completed).length
  const total = (todos ?? []).length
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="min-h-screen px-6 py-12" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="mx-auto" style={{ maxWidth: '620px' }}>

        {/* Header */}
        <header className="flex items-start justify-between mb-10">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <div style={{
                width: '38px', height: '38px',
                background: 'var(--accent)', borderRadius: '11px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '17px', color: 'white',
                boxShadow: '0 0 24px rgba(124,108,252,0.4)',
                fontFamily: 'inherit',
              }}>✦</div>
              <span style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800, fontSize: '24px',
                color: 'var(--text-primary)', letterSpacing: '-0.5px',
              }}>Todo</span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', paddingLeft: '2px' }}>
              {user.email}
            </p>
          </div>
          <form action={signOut}>
            <button type="submit" style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              color: 'var(--text-secondary)', padding: '9px 18px',
              borderRadius: '9px', cursor: 'pointer', fontSize: '13px',
              fontFamily: 'inherit',
            }}>
              ログアウト
            </button>
          </form>
        </header>

        {/* Stats */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '14px',
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '14px', padding: '16px 20px', marginBottom: '28px',
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px' }}>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '22px', color: 'var(--text-primary)' }}>{total}</span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>タスク</span>
          </div>
          <div style={{ width: '1px', height: '20px', background: 'var(--border)' }} />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px' }}>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '22px', color: 'var(--accent)' }}>{completed}</span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>完了</span>
          </div>
          {total > 0 && (
            <>
              <div style={{ width: '1px', height: '20px', background: 'var(--border)' }} />
              <div style={{ flex: 1, height: '6px', background: 'var(--surface-2)', borderRadius: '99px', overflow: 'hidden' }}>
                <div style={{
                  width: `${pct}%`, height: '100%',
                  background: 'var(--accent)', borderRadius: '99px',
                  boxShadow: '0 0 8px rgba(124,108,252,0.5)',
                  transition: 'width 0.4s ease',
                }} />
              </div>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 500, minWidth: '32px', textAlign: 'right' }}>
                {pct}%
              </span>
            </>
          )}
        </div>

        <AddTodoForm />
        <TodoList todos={todos ?? []} />
      </div>
    </div>
  )
}
