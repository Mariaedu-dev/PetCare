// Dog CEO API: consulta e exibição da imagem em sua proporção original.
import { $ } from "./ui.js";
function breedName(url) {
    const parts = new URL(url).pathname.split("/");
    const breed = parts[parts.indexOf("breeds") + 1];
    if (!breed)
        return "Cão em destaque";
    return breed.split("-").map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(" ");
}
$("new-dog").addEventListener("click", async () => {
    const b = $("new-dog");
    b.disabled = true;
    $("dog-status").textContent = "Buscando uma imagem…";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
        const res = await fetch("https://dog.ceo/api/breeds/image/random", { signal: controller.signal });
        if (!res.ok)
            throw Error("API");
        const data = await res.json();
        if (data.status !== "success" || typeof data.message !== "string")
            throw Error("Resposta inválida");
        const url = new URL(data.message);
        if (url.protocol !== "https:" || url.hostname !== "images.dog.ceo")
            throw Error("Imagem inválida");
        const image = new Image();
        image.alt = "Imagem ilustrativa de um cão da raça " + breedName(url.href);
        image.src = url.href;
        await Promise.race([image.decode(), new Promise((_, reject) => controller.signal.addEventListener("abort", () => reject(new Error("Tempo esgotado")), { once: true }))]);
        image.width = image.naturalWidth;
        image.height = image.naturalHeight;
        $("dog-image").style.setProperty("--image-ratio", `${image.naturalWidth} / ${image.naturalHeight}`);
        $("dog-image").classList.add("has-image");
        $("dog-image").replaceChildren(image);
        $("breed-title").textContent = breedName(url.href);
        $("dog-status").textContent = "Identificação baseada no catálogo da API. Imagem ilustrativa, não é anúncio de adoção.";
    }
    catch (e) {
        $("dog-status").textContent = "Não foi possível carregar a imagem. Verifique a conexão e tente novamente.";
    }
    finally {
        clearTimeout(timeout);
        b.disabled = false;
    }
});
