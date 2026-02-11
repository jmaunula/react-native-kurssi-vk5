import { View, Text, StyleSheet, Pressable } from "react-native"
import React from "react"

type RowProps = {
  id: number
  title: string
  done: boolean
  onToggle: (id: number) => void
  onRemove: (id: number) => void
}

const Row = ({ id, title, done, onToggle, onRemove }: RowProps) => (
  <View style={styles.row}>
    <Pressable style={styles.textContainer} onPress={() => onToggle(id)}>
      <Text style={[styles.title, done && styles.done]}>{title}</Text>
    </Pressable>
    <Pressable onPress={() => onRemove(id)}>
      <Text style={styles.delete}>🗑</Text>
    </Pressable>
  </View>
)

export default Row

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  done: {
    textDecorationLine: "line-through",
    opacity: 0.5,
  },
  delete: {
    fontSize: 20,
    marginLeft: 10,
  },
})
