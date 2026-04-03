import { render } from "sass";
import { taskListElement, taskSearchInput } from "./elements";
import fetchData from "./fetchData";
import saveToDB from "./saveToDB";
import renderTaskList from "./renderTaskList";

export default function addTask(e) {
    // prevent the default form submission behavior
    e.preventDefault();
    const taskValue = taskSearchInput.value;
    // if the input is empty, do not add a task
    if (!taskValue) return;
    const task={
        value: taskValue,
        isCompleted: false
    }; 

    const tasks = fetchData("tasks") || [];
    tasks.push(task);
    // save to local storage
    saveToDB("tasks", tasks);
    // re-render the task list with the new task
    renderTaskList(tasks);
    // clear the input value after adding the task
    taskSearchInput.value = "";
}