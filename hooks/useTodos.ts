import { useReducer } from "react"
import { TaskData } from "../types/TaskData"
import dummyData from "../data/dummyData"

type TodosState = TaskData[]

type TodosAction =
  | { type: "ADD"; payload: string }
  | { type: "TOGGLE"; payload: number }
  | { type: "REMOVE"; payload: number }

const todosReducer = (state: TodosState, action: TodosAction): TodosState => {
  switch (action.type) {
    case "ADD":
      const newTask: TaskData = {
        id: Date.now(),
        title: action.payload,
        done: false,
      }
      return [...state, newTask]

    case "TOGGLE":
      return state.map((task) =>
        task.id === action.payload ? { ...task, done: !task.done } : task,
      )

    case "REMOVE":
      return state.filter((task) => task.id !== action.payload)

    default:
      return state
  }
}

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todosReducer, dummyData)

  const addTask = (title: string) => {
    const trimmed = title.trim()
    if (trimmed.length === 0) return

    dispatch({ type: "ADD", payload: trimmed })
  }

  const toggleDone = (id: number) => {
    dispatch({ type: "TOGGLE", payload: id })
  }

  const removeTask = (id: number) => {
    dispatch({ type: "REMOVE", payload: id })
  }

  return {
    todos,
    addTask,
    toggleDone,
    removeTask,
  }
}
