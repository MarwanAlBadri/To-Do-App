import { mainApp } from "./elements";
import fetchData from "./fetchData";
import renderEmptyState from "./renderEmptyState";
import renderTaskList from "./renderTaskList";

export default function initDataOnStart() {
    fetchData("darkTheme") ? mainApp.classList.add('App--isDark') : mainApp.classList.remove('App--isDark');
    if(!fetchData("tasks") ){
        renderEmptyState();
        return;
    }
    renderTaskList(fetchData("tasks") || []);

}