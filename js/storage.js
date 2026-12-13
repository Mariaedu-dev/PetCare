// Persistência local e migração dos cadastros das versões anteriores.
const key = "petcare-v1";
export const newId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export let state = { pets: [], tasks: [] };
export let storageOK = true;
try {
    const raw = localStorage.getItem(key);
    if (raw) {
        const saved = JSON.parse(raw);
        if (saved && Array.isArray(saved.tasks)) {
            const legacy = !Array.isArray(saved.pets) && saved.pet;
            const pets = Array.isArray(saved.pets) ? saved.pets : legacy ? [{ ...saved.pet, id: newId() }] : [];
            state = {
                pets,
                tasks: saved.tasks.map(t => ({ ...t, petId: t.petId ?? (legacy ? pets[0].id : "") }))
            };
            // Salva os identificadores migrados para manter vínculos estáveis.
            if (!Array.isArray(saved.pets)) save();
        }
    }
} catch { storageOK = false; }
export function save() {
    try {
        localStorage.setItem(key, JSON.stringify(state));
        storageOK = true;
        return true;
    } catch {
        storageOK = false;
        return false;
    }
}
