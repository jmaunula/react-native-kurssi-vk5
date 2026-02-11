import { StatusBar } from "expo-status-bar"
import { StyleSheet, Text, View } from "react-native"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { useState } from "react"
import InputRow from "./components/InputRow"
import TodoList from "./components/TodoList"
import { useTodos } from "./hooks/useTodos"

export default function App() {
  const { todos, addTask, toggleDone, removeTask } = useTodos()
  const [text, setText] = useState<string>("")

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <Text style={styles.header}>Todo list</Text>
        <InputRow
          text={text}
          setText={setText}
          onSave={() => {
            addTask(text)
            setText("")
          }}
        />
        <TodoList todos={todos} onToggle={toggleDone} onRemove={removeTask} />

        <StatusBar style="auto" />
      </View>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
})
