import deleteTask from "./deleteTask";
import { getDeleteButton } from "./elements";

export default function initTaskListeners() {
    getDeleteButton().forEach((button, index) => {
    button.addEventListener("click", (e) => deleteTask(e, index));
}
)}