import { taskList, taskSearchInput } from "./elements";

export default function addTask(e) {
    e.preventDefault();
    const taskValue = taskSearchInput.value;
    if (!taskValue) return;
    taskList.innerHTML += `<li class="TaskList__taskContent">
        <div class='TaskList__checkbox' tabindex="0" role="button">
            <img class='TaskList__checkboxImg' src="./assets/icon-checkmark.svg" alt="checkmark" />
        </div>
        <div class='TaskList__valueContent'>
            <p class='TaskList__value'>
                ${taskValue}
            </p>
        <img src="./assets/icon-basket.svg"
            class='TaskList__deleteIcon'
            alt="basket-icon"
        />
        </div>
    </li>`;
    taskSearchInput.value = "";
}