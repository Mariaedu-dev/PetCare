// Busca de serviços e geolocalização opcional.
import { $ } from "./ui.js";
let coords = null;
export function updateMaps() {
    const place = $("place").value.trim();
    document.querySelectorAll(".map-link").forEach(a => {
        const query = a.dataset.query + (place ? ` em ${place}` : coords ? ` perto de ${coords.latitude},${coords.longitude}` : "");
        a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    });
}
$("place").addEventListener("input", () => {
    coords = null;
    updateMaps();
});
$("place-form").addEventListener("submit", event => {
    event.preventDefault();
    const place = $("place").value.trim();
    updateMaps();
    const query = "serviços para pets" + (place ? ` em ${place}` : coords ? ` perto de ${coords.latitude},${coords.longitude}` : "");
    $("location-status").textContent = place ? `Buscando serviços em ${place}.` : "Busca geral de serviços para pets.";
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, "_blank", "noopener,noreferrer");
});
$("locate").addEventListener("click", () => {
    if (!navigator.geolocation) {
        $("location-status").textContent = "Geolocalização indisponível. Informe sua cidade ou bairro.";
        return;
    }
    const b = $("locate");
    b.disabled = true;
    $("location-status").textContent = "Buscando sua localização…";
    navigator.geolocation.getCurrentPosition(p => {
        coords = { latitude: p.coords.latitude, longitude: p.coords.longitude };
        $("place").value = "";
        $("location-status").textContent = "Localização obtida. Escolha um serviço abaixo.";
        b.disabled = false;
        updateMaps();
    }, e => {
        coords = null;
        $("location-status").textContent = e.code === 1 ? "Permissão negada. Informe a cidade ou bairro para continuar." : "Não foi possível obter a localização. Informe a cidade ou bairro.";
        b.disabled = false;
        updateMaps();
    }, { timeout: 10000, maximumAge: 120000 });
});
