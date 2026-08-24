// ==========================================
// BASE DE DONNÉES COMPLÈTE DES PROVINCES & HUBS (E2J)
// ==========================================
const provincesDatabase = {
  estuaire: {
    name: "Province de l'Estuaire",
    blason: "./images/g1.jpg",
    subtitle: "Le cœur battant du pays, entre dynamique urbaine et proximité côtière.",
    highlights: [
      { title: "Pôle Économique", desc: "Centre névralgique des affaires, du commerce et des services d'impression grand format.", img: "./images/pg.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Programmes intensifs de stages et de formation aux métiers du numérique.", img: "./images/arbo.jpg" },
      { title: "Mobilité & Partenariats", desc: "Point de liaison logistique central et partenariats institutionnels forts.", img: "./images/mer.jpg" },
      { title: "Implantation E2J", desc: "Siège national et hubs de proximité ancrés au service des citoyens.", img: "./images/pon.jpg" }
    ],
    hubs: [
      {
        id: "libreville",
        name: "Hub Principal Libreville",
        quarter: "Centre-Ville / Boulevard Triomphal",
        contact: "+241 07 00 00 00",
        schedule: "Lun - Sam : 08h00 - 18h00",
        status: "🟢 Opérationnel",
        services: ["Bureautique avancée", "Impression grand format", "Retrait E-commerce", "Espace Coworking"],
        admin: "Admin Principal (Estuaire)"
      },
      {
        id: "owendo",
        name: "Antenne Owendo",
        quarter: "Près du Port / PK",
        contact: "+241 06 00 00 01",
        schedule: "Lun - Sam : 08h30 - 17h00",
        status: "🟢 Opérationnel",
        services: ["Services rapides", "Impression documents", "Dépôt colis"],
        admin: "Gestionnaire Local Owendo"
      }
    ]
  },
  "haut-ogooue": {
    name: "Province du Haut-Ogooué",
    blason: "./images/g2.jpg",
    subtitle: "Terre de caractère aux paysages grandioses et chaleureux.",
    highlights: [
      { title: "Pôle Économique", desc: "Soutien logistique et services adaptés aux entreprises et acteurs miniers de la région.", img: "./images/le.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Parcours de formation technique et d'insertion professionnelle pour les talents locaux.", img: "./images/plp.jpg" },
      { title: "Mobilité & Partenariats", desc: "Échanges interprovinciaux et collaboration avec le réseau académique de l'est.", img: "./images/pb.jpg" },
      { title: "Implantation E2J", desc: "Succursale stratégique offrant un accès direct à nos services technologiques.", img: "./images/cp.jpg" }
    ],
    hubs: [
      {
        id: "franceville",
        name: "Succursale Franceville",
        quarter: "Quartier Potos",
        contact: "+241 06 11 22 33",
        schedule: "Lun - Sam : 08h00 - 17h30",
        status: "🟢 Opérationnel",
        services: ["Bureautique complète", "Vente de matériel", "Formations & Stages"],
        admin: "Gestionnaire Franceville"
      }
    ]
  },
  "moyen-ogooue": {
    name: "Province du Moyen-Ogooué",
    blason: "./images/g3.jpg",
    subtitle: "Entre traditions au fil de l'eau et charme de Lambaréné.",
    highlights: [
      { title: "Pôle Économique", desc: "Optimisation des flux commerciaux et points relais e-commerce au cœur de l'Ogooué.", img: "./images/as.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Offres de stages pratiques et initiation aux outils numériques pour la jeunesse.", img: "./images/bep.jpg" },
      { title: "Mobilité & Partenariats", desc: "Connexion logistique fluviale et appui aux initiatives locales.", img: "./images/lren.jpg" },
      { title: "Implantation E2J", desc: "Hub de proximité assurant l'assistance administrative et bureautique.", img: "./images/rk.jpg" }
    ],
    hubs: [
      {
        id: "lambarene",
        name: "Succursale Lambaréné",
        quarter: "Grand Village",
        contact: "+241 07 22 33 44",
        schedule: "Lun - Ven : 08h00 - 17h00",
        status: "🟢 Opérationnel",
        services: ["Impression & Copies", "Secrétariat public", "Relais E-commerce"],
        admin: "Gestionnaire Lambaréné"
      }
    ]
  },
  ngounie: {
    name: "Province de la Ngounié",
    blason: "./images/g4.jpg",
    subtitle: "Une nature sauvage et des reliefs mystérieux.",
    highlights: [
      { title: "Pôle Économique", desc: "Appui aux structures agro-économiques et déploiement de solutions de gestion.", img: "./images/glb.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Formations professionnelles axées sur la pratique et l'autonomie sur le terrain.", img: "./images/ib2.jpg" },
      { title: "Mobilité & Partenariats", desc: "Passerelle d'échanges professionnels entre le sud et les autres provinces.", img: "./images/ci.jpg" },
      { title: "Implantation E2J", desc: "Antenne locale active pour répondre aux besoins de papeterie et de numérique.", img: "./images/lb.jpg" }
    ],
    hubs: [
      {
        id: "mouila",
        name: "Succursale Mouila",
        quarter: "Centre Urbain",
        contact: "+241 06 44 55 66",
        schedule: "Lun - Sam : 08h00 - 17h00",
        status: "🟢 Opérationnel",
        services: ["Bureautique", "Soutien scolaire & papeterie", "Assistance numérique"],
        admin: "Gestionnaire Mouila"
      }
    ]
  },
  nyanga: {
    name: "Province de la Nyanga",
    blason: "./images/g5.jpg",
    subtitle: "L'extrême sud, là où la grande forêt rencontre l'océan.",
    highlights: [
      { title: "Pôle Économique", desc: "Développement de points relais e-commerce dans l'extrême sud du pays.", img: "./images/pm.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Recrutement, encadrement et formation de talents locaux pour l'avenir.", img: "./images/prm.jpg" },
      { title: "Mobilité & Partenariats", desc: "Intégration du réseau national d'E2J pour dynamiser l'accès aux services.", img: "./images/nf.jpg" },
      { title: "Implantation E2J", desc: "Succursale offrant des services multimédias et bureautiques modernes.", img: "./images/bn.jpg" }
    ],
    hubs: [
      {
        id: "tchibanga",
        name: "Succursale Tchibanga",
        quarter: "Quartier Commercial",
        contact: "+241 07 55 66 77",
        schedule: "Lun - Sam : 08h00 - 16h30",
        status: "🟢 Opérationnel",
        services: ["Secrétariat", "Services administratifs rapides", "Point relais"],
        admin: "Gestionnaire Tchibanga"
      }
    ]
  },
  "ogooue-ivindo": {
    name: "Province de l'Ogooué-Ivindo",
    blason: "./images/g6.jpg",
    subtitle: "Le sanctuaire vert, au cœur de la grande forêt équatoriale.",
    highlights: [
      { title: "Pôle Économique", desc: "Solutions de gestion administrative adaptées aux spécificités de la zone forestière.", img: "./images/ck.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Programmes d'immersion et de stages pour acquérir de l'expérience concrète.", img: "./images/pni.jpg" },
      { title: "Mobilité & Partenariats", desc: "Rapprochement des services numériques au plus près des populations locales.", img: "./images/mk2.jpg" },
      { title: "Implantation E2J", desc: "Hub de proximité garantissant un support technique fiable et rapide.", img: "./images/cmi.jpg" }
    ],
    hubs: [
      {
        id: "makokou",
        name: "Succursale Makokou",
        quarter: "Centre Ville",
        contact: "+241 06 77 88 99",
        schedule: "Lun - Ven : 08h00 - 16h30",
        status: "🟢 Opérationnel",
        services: ["Bureautique", "Impression documents", "Assistance locale"],
        admin: "Gestionnaire Makokou"
      }
    ]
  },
  "ogooue-lolo": {
    name: "Province de l'Ogooué-Lolo",
    blason: "./images/g7.jpg",
    subtitle: "Terre de collines douces et de richesses historiques.",
    highlights: [
      { title: "Pôle Économique", desc: "Assistance logistique et prestations de services aux entreprises locales.", img: "./images/ib2.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Parcours qualifiants favorisant l'embauche et l'esprit d'entreprise.", img: "./images/kk.jpg" },
      { title: "Mobilité & Partenariats", desc: "Collaboration active avec les acteurs institutionnels et commerciaux de la région.", img: "./images/gl.jpg" },
      { title: "Implantation E2J", desc: "Antenne régionale moderne pour le traitement de dossiers et la bureautique.", img: "./images/mb.jpg" }
    ],
    hubs: [
      {
        id: "koulamoutou",
        name: "Succursale Koulamoutou",
        quarter: "Quartier Madoukou",
        contact: "+241 07 88 99 00",
        schedule: "Lun - Sam : 08h00 - 17h00",
        status: "🟢 Opérationnel",
        services: ["Secrétariat", "Vente fournitures", "Services numériques"],
        admin: "Gestionnaire Koulamoutou"
      }
    ]
  },
  "ogooue-maritime": {
    name: "Province de l'Ogooué-Maritime",
    blason: "./images/g8.jpg",
    subtitle: "Port-Gentil, la cité pétrolière ouverte sur l'océan.",
    highlights: [
      { title: "Pôle Économique", desc: "Carrefour industriel et pôle d'attraction majeur pour nos services e-commerce.", img: "./images/ogooue-maritime-1.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Spécialisation technique poussée et opportunités de carrières ambitieuses.", img: "./images/ogooue-maritime-2.jpg" },
      { title: "Mobilité & Partenariats", desc: "Échanges permanents de compétences et de logistique avec Libreville.", img: "./images/ogooue-maritime-3.jpg" },
      { title: "Implantation E2J", desc: "Hub économique de pointe spécialisé dans les solutions pour entreprises.", img: "./images/ogooue-maritime-4.jpg" }
    ],
    hubs: [
      {
        id: "port-gentil",
        name: "Succursale Port-Gentil",
        quarter: "Chaudron / Centre Commercial",
        contact: "+241 06 33 22 11",
        schedule: "Lun - Sam : 08h00 - 18h00",
        status: "🟢 Opérationnel",
        services: ["Impression grand format", "Solutions entreprises", "Bureautique pro", "E-commerce"],
        admin: "Gestionnaire Port-Gentil"
      }
    ]
  },
  "woleu-ntem": {
    name: "Province du Woleu-Ntem",
    blason: "./images/g9.jpg",
    subtitle: "Le grand nord dynamique, terre d'agriculture et d'échanges.",
    highlights: [
      { title: "Pôle Économique", desc: "Hub transfrontalier stratégique pour le commerce et la logistique E2J.", img: "./images/mt1.jpg" },
      { title: "Opportunités pour les Jeunes", desc: "Soutien à l'entrepreneuriat des jeunes et formations pratiques ancrées dans le réel.", img: "./images/tb.jpg" },
      { title: "Mobilité & Partenariats", desc: "Connexion fluide et sécurisée avec le réseau national d'antennes.", img: "./images/akok.jpg" },
      { title: "Implantation E2J", desc: "Présence renforcée (Oyem & Bitam) pour un service de proximité irréprochable.", img: "./images/bt.jpg" }
    ],
    hubs: [
      {
        id: "oyem",
        name: "Succursale Oyem",
        quarter: "Nsang Eyang",
        contact: "+241 07 12 34 56",
        schedule: "Lun - Sam : 08h00 - 17h30",
        status: "🟢 Opérationnel",
        services: ["Bureautique", "Formations", "Services administratifs"],
        admin: "Gestionnaire Oyem"
      },
      {
        id: "bitam",
        name: "Antenne Bitam",
        quarter: "Centre Frontière",
        contact: "+241 06 65 43 21",
        schedule: "Lun - Sam : 08h30 - 17h00",
        status: "🟢 Opérationnel",
        services: ["Point relais colis", "Impression rapide", "Secrétariat"],
        admin: "Gestionnaire Bitam"
      }
    ]
  }
};

// ==========================================
// LOGIQUE D'AFFICHAGE DE LA PAGE DE DÉTAIL
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const provinceSlug = urlParams.get("province") || "estuaire";
  const data = provincesDatabase[provinceSlug] || provincesDatabase["estuaire"];

  // 1. Remplissage des infos de la province
  const nameEl = document.getElementById("province-name");
  const descEl = document.getElementById("province-description");
  const imgEl = document.getElementById("province-img");

  if (nameEl) nameEl.textContent = data.name;
  if (descEl) descEl.textContent = data.subtitle;
  if (imgEl) imgEl.src = data.blason;

  // 2. Affichage de la galerie d'images (visages de la province)
  const grid = document.getElementById("tourist-spots-grid");
  if (grid && data.highlights) {
    grid.innerHTML = data.highlights.map(h => `
      <div class="spot-card">
        <div class="spot-card-img">
          <img src="${h.img}" alt="${h.title}">
        </div>
        <div class="spot-card-body">
          <h4>${h.title}</h4>
          <p>${h.desc}</p>
        </div>
      </div>
    `).join("");
  }

  // 3. Affichage dynamique des Hubs avec le bouton "Voir la boutique" stylisé
  const agenciesList = document.getElementById("agencies-list");
  if (agenciesList && data.hubs) {
    agenciesList.innerHTML = data.hubs.map(hub => `
      <div class="agency-card">
        <div class="agency-header">
          <div class="agency-title-area">
            <h4>${hub.name}</h4>
            <p class="agency-quarter"><i class="fa-solid fa-location-dot"></i> Quartier : ${hub.quarter}</p>
          </div>
          <div class="agency-actions">
            <span class="agency-status-badge">${hub.status}</span>
            <a href="hub-boutique.html?province=${provinceSlug}&hub=${hub.id}" class="btn-shop-hub">
              <i class="fa-solid fa-store"></i> Voir la boutique
            </a>
          </div>
        </div>
        
        <div class="agency-details-grid">
          <div><i class="fa-solid fa-phone"></i> <strong>Contact :</strong> ${hub.contact}</div>
          <div><i class="fa-solid fa-clock"></i> <strong>Horaires :</strong> ${hub.schedule}</div>
        </div>

        <div class="services-tag-container">
          <span class="services-tag-label">Services disponibles dans ce Hub :</span>
          <div class="services-tags-flex">
            ${hub.services.map(service => `
              <span class="service-badge">
                <i class="fa-solid fa-check"></i> ${service}
              </span>
            `).join("")}
          </div>
        </div>
      </div>
    `).join("");
  }
});
