import fetchData from "./fetchData";
import saveToDB from "./saveToDB";

export default function toggleCompleteTasks (event , index){
    let element =event.currentTarget.parentElement;
    element.classList.toggle('TaskList__taskContent--isActive');
    let data=fetchData("tasks");
    let hasClass = element.classList.contains('TaskList__taskContent--isActive');
    if(hasClass){
        data[index].isCompleted = true;
        saveToDB("tasks",data)
    }else{
        data[index].isCompleted = false;
        saveToDB("tasks",data)
    }
}