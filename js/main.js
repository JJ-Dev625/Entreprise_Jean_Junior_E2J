document.addEventListener("DOMContentLoaded", function() {
    // 1. Diaporama automatique pour le Hero
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    function nextSlide() {
        if (slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 0) {
        setInterval(nextSlide, 5000);
    }

    // 2. Tableau des 9 provinces pour générer dynamiquement la grille de la page d'accueil
    // (Les slugs correspondent exactement aux clés de la base de données de vos succursales)
    const provincesList = [
        { name: "Estuaire", tag: "Libreville, Ntoum, Kango...", img: "./images/g1.jpg", slug: "estuaire" },
        { name: "Haut-Ogooué", tag: "Franceville, Moanda, Bakoumba...", img: "./images/g2.jpg", slug: "haut-ogooue" },
        { name: "Moyen-Ogooué", tag: "Lambaréné, Ndjolé...", img: "./images/g3.jpg", slug: "moyen-ogooue" },
        { name: "Ngounié", tag: "Mouila, Tchibanga, Ndendé...", img: "./images/g4.jpg", slug: "ngounie" },
        { name: "Nyanga", tag: "Tchibanga, Mayumba...", img: "./images/g5.jpg", slug: "nyanga" },
        { name: "Ogooué-Ivindo", tag: "Makokou, Booué...", img: "./images/g6.jpg", slug: "ogooue-ivindo" },
        { name: "Ogooué-Lolo", tag: "Koulamoutou, Lastoursville...", img: "./images/g7.jpg", slug: "ogooue-lolo" },
        { name: "Ogooué-Maritime", tag: "Port-Gentil, Omboué...", img: "./images/g8.jpg", slug: "ogooue-maritime" },
        { name: "Woleu-Ntem", tag: "Oyem, Bitam, Mitzic...", img: "./images/g9.jpg", slug: "woleu-ntem" }
    ];

    const gridContainer = document.getElementById('provinces-grid-container');
    
    if (gridContainer) {
        gridContainer.innerHTML = provincesList.map(p => `
            <div class="province-card-item">
                <div class="province-card-img-wrapper">
                    <img src="${p.img}" alt="${p.name}">
                    <div class="province-card-img-overlay"></div>
                    <h3>${p.name}</h3>
                </div>
                <div class="province-card-body">
                    <p><i class="fa-solid fa-location-crosshairs" style="color: var(--accent-blue); margin-right: 5px;"></i> ${p.tag}</p>
                    <a href="detail.html?province=${p.slug}" class="btn-province-link">
                        Voir nos agences &rarr;
                    </a>
                </div>
            </div>
        `).join('');
    }
});
