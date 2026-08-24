// Liste complète des articles de la boutique (6 par catégorie - Total 24 produits)
const storeProducts = [
    // --- CATEGORIE : HIGH-TECH ---
    {
        id: 1,
        name: "Accessoires & Périphériques High-Tech",
        category: "hightech",
        province: "Estuaire",
        price: "10 000 FCFA",
        image: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=500&q=80",
        badge: "En stock",
        location: "Stock Central (Libreville)"
    },
    {
        id: 2,
        name: "Casque Audio Professionnel Studio",
        category: "hightech",
        province: "Estuaire",
        price: "25 000 FCFA",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
        badge: "Populaire",
        location: "Libreville"
    },
    {
        id: 3,
        name: "Montre Connectée Sport & Santé",
        category: "hightech",
        province: "Ogooué-Maritime",
        price: "18 500 FCFA",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
        badge: "Nouveau",
        location: "Port-Gentil"
    },
    {
        id: 4,
        name: "Manette de Jeux Ergonomique RGB",
        category: "hightech",
        province: "Haut-Ogooué",
        price: "12 000 FCFA",
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=500&q=80",
        badge: "En stock",
        location: "Franceville"
    },
    {
        id: 5,
        name: "Clé USB Sécurisée 128Go Ultra-Rapide",
        category: "hightech",
        province: "Estuaire",
        price: "9 500 FCFA",
        image: "https://images.unsplash.com/photo-1544085311-1eaef4d8ae35?auto=format&fit=crop&w=500&q=80",
        badge: "Promo",
        location: "Libreville"
    },
    {
        id: 6,
        name: "Enceinte Bluetooth Waterproof Portable",
        category: "hightech",
        province: "Moyen-Ogooué",
        price: "14 000 FCFA",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=80",
        badge: "Tendance",
        location: "Lambaréné"
    },

    // --- CATEGORIE : VETEMENTS & MODE ---
    {
        id: 7,
        name: "Veste Urbanwear Moderne & Résistante",
        category: "vetements",
        province: "Estuaire",
        price: "22 000 FCFA",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80",
        badge: "Tendance",
        location: "Stock Central"
    },
    {
        id: 8,
        name: "Casquette Stylisée E2J Édition Limitée",
        category: "vetements",
        province: "Ogooué-Maritime",
        price: "6 000 FCFA",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=500&q=80",
        badge: "Exclusif",
        location: "Port-Gentil"
    },
    {
        id: 9,
        name: "Sweat à Capuche Confort Premium",
        category: "vetements",
        province: "Haut-Ogooué",
        price: "18 000 FCFA",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=500&q=80",
        badge: "Populaire",
        location: "Franceville"
    },
    {
        id: 10,
        name: "Sac à Dos Casual Imperméable",
        category: "vetements",
        province: "Estuaire",
        price: "15 000 FCFA",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80",
        badge: "En stock",
        location: "Libreville"
    },
    {
        id: 11,
        name: "T-shirt Coton Bio Logo Brodé",
        category: "vetements",
        province: "Woleu-Ntem",
        price: "8 000 FCFA",
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80",
        badge: "Nouveau",
        location: "Oyem"
    },
    {
        id: 12,
        name: "Ceinture en Cuir Véritable Classique",
        category: "vetements",
        province: "Ngounié",
        price: "7 500 FCFA",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80",
        badge: "Chic",
        location: "Mouila"
    },

    // --- CATEGORIE : IMPRESSION ---
    {
        id: 13,
        name: "Pack Impression Sublimation Aluminium",
        category: "impression",
        province: "Estuaire",
        price: "35 000 FCFA",
        image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=500&q=80",
        badge: "Pro",
        location: "Libreville"
    },
    {
        id: 14,
        name: "Imprimante Jet d'Encre Professionnelle",
        category: "impression",
        province: "Ogooué-Maritime",
        price: "75 000 FCFA",
        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=500&q=80",
        badge: "En stock",
        location: "Port-Gentil"
    },
    {
        id: 15,
        name: "Lot de 100 Cartes de Visite Premium Pelliculées",
        category: "impression",
        province: "Estuaire",
        price: "12 500 FCFA",
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=500&q=80",
        badge: "Populaire",
        location: "Libreville"
    },
    {
        id: 16,
        name: "Roller Banner / Kakémono Publicitaire 85x200cm",
        category: "impression",
        province: "Haut-Ogooué",
        price: "28 000 FCFA",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=500&q=80",
        badge: "Pro",
        location: "Franceville"
    },
    {
        id: 17,
        name: "Papier Photo Glacé A4 (Paquet de 100)",
        category: "impression",
        province: "Estuaire",
        price: "6 500 FCFA",
        image: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&w=500&q=80",
        badge: "En stock",
        location: "Stock Central"
    },
    {
        id: 18,
        name: "Tampon Encreur Professionnel Personnalisé",
        category: "impression",
        province: "Nyanga",
        price: "9 000 FCFA",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80",
        badge: "Bureau",
        location: "Tchibanga"
    },

    // --- CATEGORIE : SERVICES PRO ---
    {
        id: 19,
        name: "Kit de Maintenance & Outils Réseau",
        category: "services",
        province: "Haut-Ogooué",
        price: "15 000 FCFA",
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=500&q=80",
        badge: "Populaire",
        location: "Franceville"
    },
    {
        id: 20,
        name: "Audit Informatique & Sécurité Réseau (1 Jour)",
        category: "services",
        province: "Estuaire",
        price: "50 000 FCFA",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=500&q=80",
        badge: "Expert",
        location: "Libreville"
    },
    {
        id: 21,
        name: "Configuration Poste de Travail & Installation OS",
        category: "services",
        province: "Ogooué-Maritime",
        price: "10 000 FCFA",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80",
        badge: "Rapide",
        location: "Port-Gentil"
    },
    {
        id: 22,
        name: "Formation Accompagnement Numérique (Pack 5h)",
        category: "services",
        province: "Estuaire",
        price: "30 000 FCFA",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=500&q=80",
        badge: "Formation",
        location: "Libreville"
    },
    {
        id: 23,
        name: "Contrat de Maintenance Annuel Bureautique",
        category: "services",
        province: "Estuaire",
        price: "120 000 FCFA",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=500&q=80",
        badge: "Entreprise",
        location: "Stock Central"
    },
    {
        id: 24,
        name: "Diagnostic & Récupération de Données Disque Dur",
        category: "services",
        province: "Ogooué-Ivindo",
        price: "25 000 FCFA",
        image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=500&q=80",
        badge: "Technique",
        location: "Makokou"
    }
];

// --- NAVIGATION VERS LA PAGE DE DÉTAILS ---
window.openProductDetail = function(productId) {
    const product = storeProducts.find(p => p.id === productId);
    if (!product) return;

    // Enregistrer le produit sélectionné dans le localStorage
    localStorage.setItem("e2j_selected_product", JSON.stringify(product));
    // Rediriger vers la page dédiée
    window.location.href = "product.html";
};

// --- GESTION DU PANIER (LOCALSTORAGE) & NOTIFICATION TOAST ---
window.addToCart = function(productId) {
    const product = storeProducts.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];

    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("e2j_cart", JSON.stringify(cart));
    updateCartBadge();
    
    showCustomToast(`"${product.name}" a été ajouté à votre panier !`);
};

function updateCartBadge() {
    const cartBadge = document.querySelector(".cart-badge");
    if (!cartBadge) return;

    let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
}

// Fonction pour afficher le Toast personnalisé aux couleurs de la charte
function showCustomToast(message) {
    const existingToast = document.getElementById("e2j-custom-toast");
    if (existingToast) existingToast.remove();

    const toast = document.createElement("div");
    toast.id = "e2j-custom-toast";
    toast.innerHTML = `
        <i class="fa-solid fa-circle-check" style="color: #60a5fa; font-size: 1.2rem;"></i>
        <span style="flex: 1; font-size: 0.85rem; font-weight: 600; color: #ffffff;">${message}</span>
    `;
    
    toast.style.cssText = `
        position: fixed;
        bottom: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: #0f172a;
        color: #ffffff;
        padding: 12px 20px;
        border-radius: 12px;
        border: 1px solid #3b82f6;
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 9999;
        animation: slideUpFade 0.3s ease-out forwards;
        max-width: 90%;
        width: 350px;
    `;

    if (!document.getElementById("toast-animation-style")) {
        const styleSheet = document.createElement("style");
        styleSheet.id = "toast-animation-style";
        styleSheet.textContent = `
            @keyframes slideUpFade {
                from { opacity: 0; transform: translate(-50%, 20px); }
                to { opacity: 1; transform: translate(-50%, 0); }
            }
        `;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.3s ease";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


// --- CHARGEMENT DE LA PAGE ET FILTRAGES ---
document.addEventListener("DOMContentLoaded", () => {
    const gridContainer = document.getElementById("product-grid");
    const categoryButtons = document.querySelectorAll(".cat-pill");
    const countLabel = document.getElementById("product-count");
    const provinceSelect = document.getElementById("province-select");
    const searchInput = document.querySelector("input[name='q']") || document.getElementById("search-input");
    const searchForm = document.querySelector(".market-search-bar");

    // Mettre à jour le badge du panier dès l'ouverture de la page
    updateCartBadge();

    // Fonction pour afficher les produits dans le DOM (avec déclenchement des détails au clic sur la carte ou l'image)
    function renderProducts(products) {
        if (!gridContainer) return;
        gridContainer.innerHTML = "";
        
        if (countLabel) {
            countLabel.textContent = `${products.length} article(s) trouvé(s)`;
        }

        if (products.length === 0) {
            gridContainer.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #64748b; padding: 40px 0;">Aucun article disponible selon ces critères.</p>`;
            return;
        }

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "market-card";
            card.innerHTML = `
                <div class="market-card-img" onclick="openProductDetail(${product.id})" style="cursor: pointer;">
                    <span class="market-status-badge">${product.badge}</span>
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="market-card-body">
                    <span class="market-location"><i class="fa-solid fa-location-dot"></i> ${product.location}</span>
                    <h3 onclick="openProductDetail(${product.id})" style="cursor: pointer;">${product.name}</h3>
                    <div class="market-price">${product.price}</div>
                    <div style="display: flex; gap: 8px; margin-top: 10px;">
                        <button class="market-buy-btn" onclick="addToCart(${product.id})" style="flex: 1;">
                            <i class="fa-solid fa-cart-plus"></i> Commander
                        </button>
                        <button onclick="openProductDetail(${product.id})" style="background: #e2e8f0; color: #1e293b; border: none; padding: 8px 12px; border-radius: 8px; cursor: pointer; font-size: 0.85rem;" title="Voir les détails">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                    </div>
                </div>
            `;
            gridContainer.appendChild(card);
        });
    }

    // Fonction globale de filtrage combiné (Catégorie + Province + Recherche Texte)
    function filterAndRender() {
        const activeBtn = document.querySelector(".cat-pill.active");
        const selectedCategory = activeBtn ? activeBtn.getAttribute("data-category") : "all";
        const selectedProvince = provinceSelect ? provinceSelect.value : "all";
        const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";

        let result = storeProducts;

        // 1. Filtre par catégorie
        if (selectedCategory !== "all") {
            result = result.filter(item => item.category === selectedCategory);
        }

        // 2. Filtre par province
        if (selectedProvince !== "all") {
            result = result.filter(item => item.province === selectedProvince);
        }

        // 3. Filtre par texte de recherche
        if (searchText !== "") {
            result = result.filter(item => 
                item.name.toLowerCase().includes(searchText) || 
                item.location.toLowerCase().includes(searchText) ||
                item.badge.toLowerCase().includes(searchText)
            );
        }

        renderProducts(result);
    }

    // Affichage initial
    renderProducts(storeProducts);

    // Écouteur sur les clics de catégories
    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            categoryButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            filterAndRender();
        });
    });

    // Écouteur sur le sélecteur de province
    if (provinceSelect) {
        provinceSelect.addEventListener("change", filterAndRender);
    }

    // Écouteur sur la barre de recherche textuelle (frappe en temps réel)
    if (searchInput) {
        searchInput.addEventListener("input", filterAndRender);
    }

    // Empêcher le rechargement brutal de la page à la soumission du formulaire de recherche
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            filterAndRender();
        });
    }
});
