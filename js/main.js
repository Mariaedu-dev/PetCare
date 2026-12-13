// Inicialização da aplicação, navegação e registro da PWA.
import { $ } from "./ui.js";
import { render } from "./care.js";
import { updateMaps } from "./services.js";
import "./dogs.js";
import "./accessibility.js";
function navigate() {
    const names = ["inicio", "agenda", "servicos", "explorar"];
    const page = names.includes(location.hash.slice(1)) ? location.hash.slice(1) : "inicio";
    names.forEach(n => $(n).hidden = n !== page);
    document.querySelectorAll("[data-page]").forEach(a => {
        const active = a.dataset.page === page;
        a.classList.toggle("active", active);
        if (active)
            a.setAttribute("aria-current", "page");
        else
            a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    render();
}
window.addEventListener("hashchange", navigate);
$("date-label").textContent = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
navigate();
updateMaps();
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol))
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {
    }));
