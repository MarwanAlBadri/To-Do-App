import deleteTask from "./deleteTask";
import {  getDeleteButton, getTasksElement } from "./elements";
import toggleCompleteTasks from "./toggleCompleteTasks";

export default function initTaskListeners() {
    getDeleteButton().forEach((button, index) => {
    button.addEventListener("click", (e) => deleteTask(e, index));
})

    getTasksElement().forEach((button, index) => {
    button.firstElementChild.addEventListener("click", (e) => toggleCompleteTasks(e, index));
    button.firstElementChild.addEventListener("keydown", (e) => e.key === "Enter" && toggleCompleteTasks(e, index));

})

}