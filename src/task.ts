export type State = 'done' | 'todo'

export interface Task {
  created: number
  title: string
  state: State
  description: string
}
