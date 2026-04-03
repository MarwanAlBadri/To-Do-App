import { taskListElement } from "./elements";

export default function renderEmptyState() {
    taskListElement.innerHTML = `<li class='EmptyList'>
        <img class='EmptyList__img' src="./assets/icon-empty.svg" alt="list is empty" />
        <p>قائمة المهام فارغة</p>
    </li>`;
}