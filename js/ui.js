// Utilitários de interface compartilhados.
export const $ = id => document.getElementById(id);
export const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
let toastTimer;
export function notify(message) {
    $("toast").textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        $("toast").textContent = "";
    }, 3500);
}
export function localDate() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function formatDate(s) {
    return new Date(s + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}
export function el(tag, cls, txt) {
    const node = document.createElement(tag);
    if (cls)
        node.className = cls;
    if (txt !== undefined)
        node.textContent = txt;
    return node;
}
export function button(cls, label, ico, handler) {
    const b = el("button", cls);
    b.type = "button";
    b.setAttribute("aria-label", label);
    b.title = label;
    b.innerHTML = icon(ico);
    b.addEventListener("click", handler);
    return b;
}
export function empty(container, ico, title, description, action, handler) {
    const wrap = el("div", "empty");
    const sym = el("span", "stat-icon mint");
    sym.innerHTML = icon(ico);
    wrap.append(sym, el("strong", "", title), el("p", "", description));
    if (action) {
        const b = el("button", "secondary", action);
        b.addEventListener("click", handler);
        wrap.append(b);
    }
    container.append(wrap);
}
