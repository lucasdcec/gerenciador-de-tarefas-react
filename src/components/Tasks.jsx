import { ChevronRight, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks(props) {
  const navigate = useNavigate();

  function onSeeDetails(task) {
    const query = new URLSearchParams(); // Para dar mais segurança ao lidar com os parâmetros
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/tasks?${query.toString()}`);
    //  navigate(`/tasks?title=${task.title}&description=${task.description}`);
  }

  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {" "}
      {props.task.length === 0 ? (
        <p className="text-slate-600 text-center">Nenhuma tarefa disponível.</p>
      ) : (
        props.task.map((task) => (
          <li key={task.id} className="flex gap-2">
            {" "}
            <button
              className={`bg-slate-400 text-white text-left p-2 rounded-md w-full ${
                task.completed && "line-through"
              }`}
              onClick={() => props.onTaskClick(task.id)}
            >
              {" "}
              {task.title}{" "}
            </button>{" "}
            <Button onClick={() => onSeeDetails(task)}>
              {" "}
              <ChevronRight />{" "}
            </Button>{" "}
            <Button onClick={() => props.deleteTask(task.id)}>
              {" "}
              <Trash2 />{" "}
            </Button>{" "}
          </li>
        ))
      )}{" "}
    </ul>
  );
}

// O gap-2 dá um espaçamento entre os botões
export default Tasks;
