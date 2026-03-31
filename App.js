import React, { useState } from "react";
import { StyleSheet, View, FlatList, Text } from "react-native";
import { CheckBox, Input, Button } from "@rneui/themed";

export default function App() {
  // Default tasks stored in state
  const [tasks, setTasks] = useState([
    { key: "1", description: "Buy groceries", completed: false },
    { key: "2", description: "Finish homework", completed: true },
    { key: "3", description: "Walk the dog", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");

  // Toggle completion
  const toggleTask = (key) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.key === key ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task
  const deleteTask = (key) => {
    setTasks((prev) => prev.filter((task) => task.key !== key));
  };

  // Add new task
  const addTask = () => {
    if (newTask.trim() === "") return;

    const newItem = {
      key: Date.now().toString(),
      description: newTask,
      completed: false,
    };

    setTasks((prev) => [...prev, newItem]);
    setNewTask("");
  };

  // Render each item
  const renderItem = ({ item }) => (
    <View style={styles.taskRow}>
      <CheckBox
        checked={item.completed}
        onPress={() => toggleTask(item.key)}
      />

      <Text
        style={[
          styles.taskText,
          item.completed && styles.completedText
        ]}
      >
        {item.description}
      </Text>

      {/* Red delete button styled like Add button */}
      <Button
        title="Delete"
        onPress={() => deleteTask(item.key)}
        buttonStyle={styles.deleteButton}
        titleStyle={{ fontSize: 14 }}
        containerStyle={{ marginLeft: 10 }}
      />
    </View>
  );

  return (
    <View style={styles.container}>

      {/* Title + Greeting */}
      <Text style={styles.title}>My Todo List</Text>
      <Text style={styles.subtitle}>Hello User!</Text>

      {/* Input + Add button */}
      <View style={styles.inputRow}>
        <Input
          placeholder="New task..."
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
          containerStyle={{ flex: 1 }}
        />
        <Button title="Add" onPress={addTask} />
      </View>

      {/* Task list */}
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#cdadeb",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#000",
  },
  subtitle: {
    fontSize: 20,
    marginBottom: 20,
    color: "#000",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  taskText: {
    fontSize: 18,
    marginLeft: 10,
    flex: 1, // pushes delete button to the right
  },
  completedText: {
    textDecorationLine: "line-through",
    textDecorationStyle: "solid",
    color: "#000000",
  },
  deleteButton: {
    backgroundColor: "red",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
});
