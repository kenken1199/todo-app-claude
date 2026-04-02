export type Todo = {
  id: string
  user_id: string
  title: string
  is_completed: boolean
  created_at: string
}

export type TodoInsert = {
  title: string
  user_id: string
  is_completed?: boolean
}
