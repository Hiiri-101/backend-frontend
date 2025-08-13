import { Task } from "./Task";
import { useSelector, useDispatch } from "react-redux";
import { fetchTasks } from "../features/tasks/taskSlice";
import { useEffect } from "react"

export const Tasks = () => {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks) || [];

  useEffect(() => {
    const promise = dispatch(fetchTasks());

    return () => {
      promise.abort();
    }

  }, [dispatch])

  return (
    <>
      {tasks.length > 0
        ? tasks.map((task) => <Task key={task._id} task={task} />)
        : "Ei näytettäviä tehtäviä" }
    </>
  );
};
