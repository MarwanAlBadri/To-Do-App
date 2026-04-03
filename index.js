import addTask from "./scripts/addTask";
import darkModeToggle from "./scripts/darkModeToggle";
import { taskListElement, taskListLink, taskSearchButton } from "./scripts/elements";
import initDataOnStart from "./scripts/initDataOnStart";
// dark mode toggle

initDataOnStart();

taskSearchButton.addEventListener("click", addTask);
darkModeToggle();

taskListLink.addEventListener("click", () => {
    taskListElement.classList.toggle('TaskList__list--hideCompleted');
    taskListLink.classList.toggle('TaskList__link--isActive');
})
