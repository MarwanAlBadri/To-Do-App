import { darkThemeToggle, mainApp } from "./elements";
import saveToDB from "./saveToDB";

export default function darkModeToggle() {
    darkThemeToggle.addEventListener('click', () => {
        mainApp.classList.toggle('App--isDark');
        saveToDB("darkTheme",mainApp.classList.contains('App--isDark'));
    });
}