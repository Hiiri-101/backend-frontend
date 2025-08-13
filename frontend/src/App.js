
import { Header } from "./components/Header"
import { Tasks } from "./components/Tasks"
import { AddTask } from "./components/AddTask"
import { useState } from "react"

function App() {
  const [showAddTask, setShowAddTask] = useState(false)


  const handelAddTask = (task) => {
    addTask(task, url, setData)
  }

  const handleDeleteTask = (id) => {
    deleteTask(id, url, setData)
   }
  const handleToggleReminder = (id) => { 
    toggleReminder(id, url, setData)
  }

  return (
    <div className="container">
      <Header
        title="Tehtävälista"
        onAdd={() => setShowAddTask(!showAddTask)}
        showAdd={showAddTask}
      />
      {showAddTask &&
        <AddTask  onAdd={handelAddTask} />
      }
      <Tasks />

    </div>


  );
}

export default App;