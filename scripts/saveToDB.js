export default function saveToDB(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}