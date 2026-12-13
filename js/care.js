// Perfil e agenda: renderização, formulários e alterações de estado.
import { $, icon, notify, localDate, formatDate, el, button, empty } from "./ui.js";
import { state, storageOK, save, newId } from "./storage.js";
let editing = null;
let editingPet = null;
function changed(message) {
    const persisted = save();
    render();
    notify(persisted ? message : "Alteração nesta sessão. Não foi possível salvar no dispositivo.");
}
function overdue(t) {
    return !t.done && t.date < localDate();
}
export function render() {
    const pending = state.tasks.filter(t => !t.done).sort((a, b) => a.date.localeCompare(b.date));
    $("pending-count").textContent = pending.length;
    $("done-count").textContent = state.tasks.length - pending.length;
    $("late-count").textContent = pending.filter(overdue).length;
    document.querySelector(".local-indicator").lastChild.textContent = storageOK ? " Dados neste dispositivo" : " Armazenamento indisponível";
    const upcoming = $("upcoming");
    upcoming.replaceChildren();
    if (!pending.length)
        empty(upcoming, "calendar", "Tudo em dia por aqui!", "Adicione um compromisso para começar a organizar a rotina.", "Adicionar cuidado", () => openTask());
    else
        pending.slice(0, 4).forEach(t => upcoming.append(taskRow(t, false)));
    renderPets();
    updatePetOptions($("pet-filter"), $("pet-filter").value, true);
    renderTasks();
}
function renderTasks() {
    const filter = $("task-filter").value;
    const petFilter = $("pet-filter").value;
    const list = state.tasks.filter(t => petFilter === "all" || (t.petId || "") === petFilter).filter(t => filter === "all" || (filter === "pending" && !t.done) || (filter === "done" && t.done) || (filter === "late" && overdue(t))).sort((a, b) => Number(a.done) - Number(b.done) || a.date.localeCompare(b.date));
    const cont = $("all-tasks");
    cont.replaceChildren();
    if (!list.length)
        empty(cont, "calendar", "Nenhum compromisso nesta lista.", "Os cuidados cadastrados aparecerão aqui.", filter === "all" ? "Adicionar cuidado" : null, () => openTask());
    else
        list.forEach(t => cont.append(taskRow(t, true)));
}
function taskRow(t, actions) {
    const row = el("div", "task" + (t.done ? " done" : ""));
    const check = button("task-check" + (t.done ? " checked" : ""), t.done ? "Marcar como pendente" : "Marcar como concluído", "check", () => {
        t.done = !t.done;
        changed(t.done ? "Cuidado concluído!" : "Cuidado reaberto.");
    });
    check.setAttribute("aria-pressed", String(t.done));
    if (!t.done)
        check.replaceChildren();
    const info = el("div", "task-info");
    info.append(el("strong", "", t.name), el("small", overdue(t) ? "late" : "", `${state.pets.find(p => p.id === t.petId)?.name || "Sem pet vinculado"} · ${t.type} · ${formatDate(t.date)}${overdue(t) ? " · Vencido" : ""}`));
    if (actions && t.note)
        info.append(el("small", "", t.note));
    row.append(check, info);
    if (actions) {
        const a = el("div", "task-actions");
        a.append(button("icon-button", "Editar cuidado", "edit", () => openTask(t)), button("icon-button", "Excluir cuidado", "trash", () => {
            if (confirm(`Excluir o cuidado “${t.name}”?`)) {
                state.tasks = state.tasks.filter(x => x.id !== t.id);
                changed("Cuidado excluído.");
            }
        }));
        row.append(a);
    }
    return row;
}
// Gerenciamento de perfis e seleção de pet nos compromissos.
function updatePetOptions(select, selected, filter = false) {
    select.replaceChildren();
    if (filter) select.add(new Option("Todos os pets", "all"));
    select.add(new Option("Sem pet vinculado", ""));
    state.pets.forEach(p => select.add(new Option(p.name, p.id)));
    select.value = Array.from(select.options).some(o => o.value === selected) ? selected : (filter ? "all" : "");
}
function renderPets() {
    const profile = $("pet-profile");
    profile.replaceChildren();
    if (!state.pets.length) {
        empty(profile, "paw", "Vamos conhecer seus pets?", "Cadastre um perfil para organizar os cuidados.", "Cadastrar pet", () => openPet());
        return;
    }
    state.pets.forEach(p => {
        const d = el("article", "pet-card");
        const av = el("div", "pet-avatar");
        av.innerHTML = icon("paw");
        const info = el("div", "pet-card-info");
        info.append(el("strong", "", p.name), el("p", "", [p.breed || "Raça não informada", p.age !== "" ? `${p.age} ano(s)` : null].filter(Boolean).join(" · ")));
        const actions = el("div", "pet-actions");
        actions.append(button("icon-button", `Editar ${p.name}`, "edit", () => openPet(p)), button("icon-button", `Excluir ${p.name}`, "trash", () => {
            if (state.tasks.some(t => t.petId === p.id)) {
                notify("Reatribua ou exclua os cuidados deste pet antes de excluir o perfil.");
                return;
            }
            if (confirm(`Excluir o perfil de “${p.name}”?`)) {
                state.pets = state.pets.filter(x => x.id !== p.id);
                changed("Perfil excluído.");
            }
        }));
        d.append(av, info, actions);
        profile.append(d);
    });
}
function openPet(p = null) {
    editingPet = p?.id || null;
    $("pet-dialog-title").textContent = editingPet ? "Editar pet" : "Novo pet";
    $("pet-name").setCustomValidity("");
    $("pet-name").value = p?.name || "";
    $("pet-breed").value = p?.breed || "";
    $("pet-age").value = p?.age ?? "";
    $("pet-dialog").showModal();
}
$("add-pet").addEventListener("click", () => openPet());
$("pet-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("pet-name").value.trim();
    if (!name) {
        $("pet-name").setCustomValidity("Informe o nome do pet.");
        $("pet-name").reportValidity();
        return;
    }
    const profile = { id: editingPet || newId(), name, breed: $("pet-breed").value.trim(), age: $("pet-age").value };
    if (editingPet) state.pets = state.pets.map(p => p.id === editingPet ? profile : p);
    else state.pets.push(profile);
    $("pet-dialog").close();
    changed("Perfil salvo!");
});
$("pet-name").addEventListener("input", () => $("pet-name").setCustomValidity(""));
function openTask(task = null) {
    editing = task?.id || null;
    const selected = task ? (task.petId || "") : $("pet-filter").value !== "all" ? $("pet-filter").value : state.pets.length === 1 ? state.pets[0].id : "";
    updatePetOptions($("task-pet"), selected);
    $("task-dialog-title").textContent = editing ? "Editar cuidado" : "Novo cuidado";
    $("task-name").value = task?.name || "";
    $("task-type").value = task?.type || "Consulta";
    $("task-date").value = task?.date || localDate();
    $("task-note").value = task?.note || "";
    $("task-name").setCustomValidity("");
    $("task-dialog").showModal();
}
document.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => openTask()));
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => $(b.dataset.close).close()));
$("task-name").addEventListener("input", () => $("task-name").setCustomValidity(""));
$("task-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("task-name").value.trim();
    if (!name) {
        $("task-name").setCustomValidity("Informe o compromisso.");
        $("task-name").reportValidity();
        return;
    }
    const current = state.tasks.find(t => t.id === editing);
    const task = { id: current?.id || newId(), petId: $("task-pet").value, name, type: $("task-type").value, date: $("task-date").value, note: $("task-note").value.trim(), done: current?.done || false };
    if (current)
        state.tasks = state.tasks.map(t => t.id === editing ? task : t);
    else
        state.tasks.push(task);
    $("task-dialog").close();
    changed(current ? "Cuidado atualizado!" : "Cuidado adicionado!");
});
$("task-filter").addEventListener("change", renderTasks);

$("pet-filter").addEventListener("change", renderTasks);
