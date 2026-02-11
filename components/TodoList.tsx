import { StyleSheet, ScrollView, Pressable } from "react-native"
import React from "react"
import Row from "./Row"
import { TaskData } from "../types/TaskData"

type TodoListProps = {
  todos: TaskData[]
  onToggle: (id: number) => void
  onRemove: (id: number) => void
}

const TodoList = ({ todos, onToggle, onRemove }: TodoListProps) => (
  <ScrollView
    style={styles.scrollView}
    contentContainerStyle={styles.scrollContent}
  >
    {todos.map((item) => (
      <Row
        key={item.id}
        id={item.id}
        title={item.title}
        done={item.done}
        onToggle={onToggle}
        onRemove={onRemove}
      />
    ))}
  </ScrollView>
)

export default TodoList

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
})
