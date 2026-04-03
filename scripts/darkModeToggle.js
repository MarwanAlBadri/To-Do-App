import { darkThemeToggle, mainApp } from "./elements";

export default function darkModeToggle() {
    darkThemeToggle.addEventListener('click', () => {
        mainApp.classList.toggle('App--isDark');
    });
}