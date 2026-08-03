// ==========================================
// LÓGICA DEL VIDEO BANNER (SLIDER) - Añade más videos aquí si lo deseas
// ==========================================
const videos = [
    "video1.mp4",
    "Video2.mp4",
    "Video3.mp4"
    // Puedes seguir añadiendo rutas de video adicionales aquí:
    // "Video4.mp4",
];

let currentIndex = 0;
const videoElement = document.getElementById("hero-video");

function changeVideo() {
    if (!videoElement) return;
    
    currentIndex = (currentIndex + 1) % videos.length;
    // Desvanece rápidamente el video actual
    videoElement.style.opacity = 0;
    
    setTimeout(() => {
        videoElement.src = videos[currentIndex];
        videoElement.load();
        videoElement.play().catch(err => console.log("Video play interrupted"));
        // Vuelve a mostrar el nuevo video con la transición rápida
        videoElement.style.opacity = 1;
    }, 300); // Coincide con la transición rápida en el CSS (0.3s)
}

if (videoElement) {
    // Cambia de video cada 7 segundos (puedes ajustarlo si prefieres otro tiempo)
    setInterval(changeVideo, 7000);
}

// ==========================================
// LÓGICA DEL MODAL DE PRODUCTOS Y SECCIONES
// ==========================================
const modal = document.getElementById("product-modal");
const closeModalBtn = document.querySelector(".close-modal");

const modalImg = document.getElementById("modal-img");
const modalBrand = document.getElementById("modal-brand");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalPrice = document.getElementById("modal-price");

// 1. Tarjetas de Lanzamiento y Populares
const allProductCards = document.querySelectorAll(".product-card, .popular-card");

allProductCards.forEach(card => {
    card.addEventListener("click", () => {
        const brand = card.getAttribute("data-brand");
        const title = card.getAttribute("data-title");
        const desc = card.getAttribute("data-desc");
        const price = card.getAttribute("data-price");
        const img = card.getAttribute("data-img");

        if (modalImg) modalImg.src = img;
        if (modalImg) modalImg.alt = title;
        if (modalBrand) modalBrand.textContent = brand;
        if (modalTitle) modalTitle.textContent = title;
        if (modalPrice) modalPrice.textContent = price;

        if (modalDesc) {
            modalDesc.innerHTML = ""; 
            const specsArray = desc.split("|"); 
            const specList = document.createElement("ul");
            specList.className = "modal-specs-list"; 
            
            specsArray.forEach(spec => {
                const listItem = document.createElement("li");
                if(spec.includes(":")) {
                    const parts = spec.split(":");
                    listItem.innerHTML = `<strong>${parts[0].trim()}:</strong> ${parts[1].trim()}`;
                } else {
                    listItem.textContent = spec.trim();
                }
                specList.appendChild(listItem);
            });
            modalDesc.appendChild(specList);
        }

        if (modal) modal.classList.add("show");
    });
});

// 2. Tarjetas de Género (Sección 4)
const genderCards = document.querySelectorAll(".gender-card");

genderCards.forEach(card => {
    card.addEventListener("click", () => {
        const category = card.getAttribute("data-category");
        
        let titleText = "";
        let descText = "";
        let priceText = "";
        let imgSrc = "";

        if (category === "mens") {
            titleText = "COLECCIÓN RECOMENDADA: MENS";
            imgSrc = "Producto1.jpg";
            priceText = "Desde $145.00";
            descText = "Selección Especial Caballero | • Dior Sauvage: Notas de Bergamota y Madera de Ámbar | • Bleu de Chanel: Elegancia atemporal amaderada | • Creed Aventus: Símbolo de éxito y poder masculino | Concentración: Eau de Parfum / Parfum";
        } else if (category === "womens") {
            titleText = "COLECCIÓN RECOMENDADA: WOMENS";
            imgSrc = "Producto2.jpg";
            priceText = "Desde $135.00";
            descText = "Selección Especial Dama | • Miss Dior: Notas florales de Rosa Centifolia y Lirio | • Lost Cherry (Unisex): Acordes de Cereza Negra y Almendra | Concentración: Eau de Parfum";
        } else if (category === "kids") {
            titleText = "COLECCIÓN RECOMENDADA: KIDS";
            imgSrc = "bebe2.webp";
            priceText = "Desde $55.00";
            descText = "Cuidado y Fragancias Infantiles | • Característica: Fórmulas hipoalergénicas, extra suaves y sin alcohol | • Baby Dior: Notas tiernas de pera, rosa silvestre y almizcle blanco | • Tous Kids: Toques divertidos de caramelo, mandarina y flor de azahar | Presentación: 100 ml";
        }

        if (modalImg) modalImg.src = imgSrc;
        if (modalImg) modalImg.alt = titleText;
        if (modalBrand) modalBrand.textContent = "G & O PARFUMS SELECTION";
        if (modalTitle) modalTitle.textContent = titleText;
        if (modalPrice) modalPrice.textContent = priceText;

        if (modalDesc) {
            modalDesc.innerHTML = ""; 
            const specsArray = descText.split("|"); 
            const specList = document.createElement("ul");
            specList.className = "modal-specs-list"; 
            
            specsArray.forEach(spec => {
                const listItem = document.createElement("li");
                if(spec.includes(":")) {
                    const parts = spec.split(":");
                    listItem.innerHTML = `<strong>${parts[0].trim()}:</strong> ${parts[1].trim()}`;
                } else {
                    listItem.textContent = spec.trim();
                }
                specList.appendChild(listItem);
            });
            modalDesc.appendChild(specList);
        }

        if (modal) modal.classList.add("show");
    });
});

// Cerrar el modal mediante la "X"
if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
        if (modal) modal.classList.remove("show");
    });
}

// Cerrar al hacer clic fuera del contenido del modal
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("show");
    }
});