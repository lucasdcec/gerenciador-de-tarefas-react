import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { v4 } from "uuid";
import Title from "./components/Title";

function App() {
  /*const [task, setTask] = useState([
    {
      id: 1,
      title: "Estudar React",
      description:
        "Ler a documentação oficial do React e fazer exercícios práticos.",
      completed: false,
    },
    {
      id: 2,
      title: "Fazer compras",
      description:
        "Comprar frutas, vegetais e outros itens essenciais para a semana.",
      completed: true,
    },
    {
      id: 3,
      title: "Ler um livro",
      description:
        "Terminar de ler o livro 'Em Diálogo Com o Senhor' e fazer anotações.",
      completed: false,
    },
  ]);
*/
  const [task, setTask] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(task));
  }, [task]);

  function onTaskClick(taskId) {
    const newTask = task.map((task) => {
      if (task.id === taskId) {
        return { ...task, completed: !task.completed };
      } else {
        return task;
      }
    });
    setTask(newTask); // Para atualizar o estado com o click
  }

  function deleteTask(taskId) {
    const newTask = task.filter((task) => task.id !== taskId); // Mantem na lista todas as tarefas que tenham id diferente do taskId
    setTask(newTask);
  }

  function addNewTask(title, description) {
    const newTask = {
      id: v4(),
      title: title,
      description: description,
      completed: false,
    };
    setTask([...task, newTask]); // Tudo o que estava antriormente (...task) + a nova tarefa
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>Gerenciador de tarefas</Title>
        <AddTask addNewTask={addNewTask} />
        <Tasks task={task} onTaskClick={onTaskClick} deleteTask={deleteTask} />
      </div>
    </div>
  );
}

export default App;
