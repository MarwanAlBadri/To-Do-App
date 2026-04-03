import addTask from "./scripts/addTask";
import darkModeToggle from "./scripts/darkModeToggle";
import { taskSearchButton } from "./scripts/elements";
// dark mode toggle
darkModeToggle();

taskSearchButton.addEventListener("click", addTask);