import React from "react"
import { StyleSheet, View, TextInput, Button } from "react-native"

type InputRowProps = {
  text: string
  setText: (text: string) => void
  onSave: () => void
}
const InputRow = ({ text, setText, onSave }: InputRowProps) => (
  <View style={styles.inputRow}>
    <TextInput
      value={text}
      onChangeText={setText}
      placeholder="Write a new task"
      style={styles.input}
    />
    <View style={styles.save}>
      <Button title="Save" onPress={onSave} />
    </View>
  </View>
)

export default InputRow

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: "row",
    marginBottom: 16,
    paddingHorizontal: 16,
    gap: 8,
    alignItems: "center",
  },
  input: {
    flex: 4,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
  },
  save: {
    flex: 1,
  },
})
