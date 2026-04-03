import renderTaskList from "./renderTaskList";
import saveToDB from "./saveToDB";

export default function deleteTask(e,index) {
    const answer = confirm("هل أنت متأكد من حذف المهمة؟");
    if (answer ===false) return;
    const tasks= JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(index,1);
    console.log(tasks);
    saveToDB("tasks",tasks);
    renderTaskList(tasks);
    console.log("Task deleted successfully");
}