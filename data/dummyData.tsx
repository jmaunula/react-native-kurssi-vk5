import { TaskData } from "../types/TaskData"

const dummyData: TaskData[] = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  title: `Task ${i + 1}`,
  done: false,
}))
export default dummyData
