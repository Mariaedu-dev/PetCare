// Preferências de leitura, tema e navegação por teclado.
import { $ } from "./ui.js";
const key = "petcare-access-v1";
const defaults = { theme: "system", font: 100 };
const themes = ["light", "dark", "system"];
const root = document.documentElement;
const media = window.matchMedia("(prefers-color-scheme: dark)");
let preferences = { ...defaults };
try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && themes.includes(saved.theme))
        preferences.theme = saved.theme;
    if (saved && Number.isInteger(saved.font) && saved.font >= 100 && saved.font <= 200 && saved.font % 25 === 0) {
        preferences.font = saved.font;
    }
}
catch {
    $("access-status").textContent = "Preferências anteriores indisponíveis.";
}
function apply() {
    const dark = preferences.theme === "dark" || (preferences.theme === "system" && media.matches);
    root.dataset.theme = dark ? "dark" : "light";
    root.style.setProperty("--font-scale", preferences.font / 100);
    root.dataset.largeText = String(preferences.font >= 150);
    $("font-size").value = `${preferences.font}%`;
    $("font-decrease").disabled = preferences.font === 100;
    $("font-increase").disabled = preferences.font === 200;
    document.querySelectorAll("input[name=\"theme\"]").forEach(input => {
        input.checked = input.value === preferences.theme;
    });
    document.querySelector("meta[name=\"theme-color\"]").content = dark ? "#14231c" : "#f6f8f4";
}
function update(next) {
    preferences = { ...preferences, ...next };
    apply();
    try {
        localStorage.setItem(key, JSON.stringify(preferences));
        $("access-status").textContent = "Preferências salvas neste navegador.";
    }
    catch {
        $("access-status").textContent = "Preferências aplicadas apenas nesta sessão.";
    }
}
$("access-open").addEventListener("click", () => $("access-panel").showModal());
$("access-panel").addEventListener("close", () => $("access-open").focus());
$("font-decrease").addEventListener("click", () => update({ font: Math.max(100, preferences.font - 25) }));
$("font-increase").addEventListener("click", () => update({ font: Math.min(200, preferences.font + 25) }));
document.querySelectorAll("input[name=\"theme\"]").forEach(input => {
    input.addEventListener("change", () => update({ theme: input.value }));
});
$("access-reset").addEventListener("click", () => update(defaults));
media.addEventListener("change", apply);
document.querySelector(".skip-link").addEventListener("click", event => {
    event.preventDefault();
    $("main-content").focus();
});
apply();
