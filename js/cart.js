document.addEventListener("DOMContentLoaded", () => {
    const cartContainer = document.getElementById("cart-items-container");
    const subtotalEl = document.getElementById("cart-subtotal");
    const shippingEl = document.getElementById("shipping-cost");
    const totalEl = document.getElementById("cart-total");
    const checkoutBtn = document.getElementById("checkout-btn");
    const provinceSelect = document.getElementById("client-province");
    const provLabel = document.getElementById("selected-prov-label");
    
    // Éléments des Modales
    const loadingModal = document.getElementById("loading-modal");
    const loadingTitle = document.getElementById("loading-title");
    const loadingDesc = document.getElementById("loading-desc");
    
    const passwordModal = document.getElementById("password-modal");
    const confirmPinBtn = document.getElementById("confirm-pin-btn");
    const secretPinInput = document.getElementById("secret-pin");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    
    const successModal = document.getElementById("success-modal");

    const shippingRates = {
        "Estuaire": 2000,
        "Ogooué-Maritime": 5000,
        "Haut-Ogooué": 6000,
        "Woleu-Ntem": 5500,
        "Moyen-Ogooué": 3500,
        "Ngounié": 5000,
        "Nyanga": 6000,
        "Ogooué-Ivindo": 6000,
        "Ogooué-Lolo": 5500
    };

    function loadCart() {
        let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];
        if (!cartContainer) return;

        if (cart.length === 0) {
            cartContainer.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #64748b; background: white; border-radius: 12px; border: 1px solid #e2e8f0;">
                    <i class="fa-solid fa-cart-shopping" style="font-size: 3rem; margin-bottom: 15px; color: #cbd5e1;"></i>
                    <p style="font-size: 1.1rem; font-weight: 500;">Votre panier est actuellement vide.</p>
                    <a href="store.html" style="display: inline-block; margin-top: 15px; padding: 10px 20px; background: #2563eb; color: white; border-radius: 8px; text-decoration: none; font-weight: 600;">Découvrir la boutique</a>
                </div>
            `;
            if (subtotalEl) subtotalEl.textContent = "0 FCFA";
            if (shippingEl) shippingEl.textContent = "0 FCFA";
            if (totalEl) totalEl.textContent = "0 FCFA";
            if (checkoutBtn) checkoutBtn.disabled = true;
            return;
        }

        if (checkoutBtn) checkoutBtn.disabled = false;
        cartContainer.innerHTML = "";
        
        let subtotal = 0;

        cart.forEach((item, index) => {
            const numericPrice = parseInt(item.price.replace(/[^0-9]/g, "")) || 0;
            const itemTotal = numericPrice * item.quantity;
            subtotal += itemTotal;

            const cartItemEl = document.createElement("div");
            cartItemEl.style.cssText = `
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 15px;
                background: #ffffff;
                border: 1px solid #e2e8f0;
                border-radius: 12px;
                margin-bottom: 12px;
            `;

            cartItemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" style="width: 70px; height: 70px; object-fit: cover; border-radius: 8px;">
                <div style="flex: 1;">
                    <h4 style="font-size: 0.95rem; font-weight: 600; color: #0f172a; margin-bottom: 4px;">${item.name}</h4>
                    <span style="font-size: 0.85rem; color: #64748b; display: block; margin-bottom: 8px;">${item.price}</span>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <button onclick="updateQuantity(${index}, -1)" style="width: 28px; height: 28px; border: 1px solid #cbd5e1; background: #f8fafc; border-radius: 6px; cursor: pointer; font-weight: bold;">-</button>
                        <span style="font-size: 0.9rem; font-weight: 600;">${item.quantity}</span>
                        <button onclick="updateQuantity(${index}, 1)" style="width: 28px; height: 28px; border: 1px solid #cbd5e1; background: #f8fafc; border-radius: 6px; cursor: pointer; font-weight: bold;">+</button>
                    </div>
                </div>
                <div style="text-align: right;">
                    <span style="display: block; font-weight: 700; color: #0f172a; margin-bottom: 10px; font-size: 0.95rem;">${itemTotal.toLocaleString()} FCFA</span>
                    <button onclick="removeItem(${index})" style="background: none; border: none; color: #ef4444; cursor: pointer; font-size: 1rem;"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            `;
            cartContainer.appendChild(cartItemEl);
        });

        calculateTotals(subtotal);
    }

    function calculateTotals(subtotal) {
        const selectedProv = provinceSelect ? provinceSelect.value : "Estuaire";
        const shippingFee = shippingRates[selectedProv] || 2000;

        if (provLabel) provLabel.textContent = selectedProv;
        if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString() + " FCFA";
        if (shippingEl) shippingEl.textContent = shippingFee.toLocaleString() + " FCFA";
        if (totalEl) totalEl.textContent = (subtotal + shippingFee).toLocaleString() + " FCFA";
    }

    window.updateQuantity = function(index, change) {
        let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];
        if (cart[index]) {
            cart[index].quantity += change;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
            localStorage.setItem("e2j_cart", JSON.stringify(cart));
            loadCart();
            updateGlobalBadge();
        }
    };

    window.removeItem = function(index) {
        let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];
        cart.splice(index, 1);
        localStorage.setItem("e2j_cart", JSON.stringify(cart));
        loadCart();
        updateGlobalBadge();
    };

    function updateGlobalBadge() {
        const cartBadge = document.querySelector(".cart-badge");
        if (!cartBadge) return;
        let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
    }

    if (provinceSelect) {
        provinceSelect.addEventListener("change", () => {
            let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];
            let subtotal = cart.reduce((sum, item) => sum + (parseInt(item.price.replace(/[^0-9]/g, "")) || 0) * item.quantity, 0);
            calculateTotals(subtotal);
        });
    }

    // Étape 1 : Clic sur "Valider la commande"
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];
            if (cart.length === 0) return;

            const name = document.getElementById("client-name").value.trim();
            const phone = document.getElementById("client-phone").value.trim();

            if (!name || !phone) {
                alert("Veuillez renseigner votre nom et votre numéro de téléphone.");
                return;
            }

            const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

            loadingTitle.textContent = "Connexion sécurisée";
            loadingDesc.textContent = `Établissement du lien avec ${paymentMethod}...`;
            loadingModal.classList.add("active");
            checkoutBtn.disabled = true;

            setTimeout(() => {
                loadingModal.classList.remove("active");
                modalTitle.textContent = `Confirmation ${paymentMethod}`;
                modalDesc.textContent = `Entrez votre code secret pour valider le paiement.`;
                secretPinInput.value = "";
                passwordModal.classList.add("active");
                checkoutBtn.disabled = false;
            }, 1500);
        });
    }

    // Étape 2 : Validation du mot de passe
    if (confirmPinBtn) {
        confirmPinBtn.addEventListener("click", () => {
            const pin = secretPinInput.value.trim();
            if (!pin) {
                alert("Veuillez entrer votre code secret.");
                return;
            }

            passwordModal.classList.remove("active");

            loadingTitle.textContent = "Validation en cours";
            loadingDesc.textContent = "Traitement de votre transaction par l'opérateur...";
            loadingModal.classList.add("active");

            setTimeout(() => {
                loadingModal.classList.remove("active");

                // Préparation du message WhatsApp
                let cart = JSON.parse(localStorage.getItem("e2j_cart")) || [];
                const name = document.getElementById("client-name").value.trim();
                const phone = document.getElementById("client-phone").value.trim();
                const province = provinceSelect.value;
                const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

                let message = `*Nouvelle Commande E2J Store*%0A%0A`;
                message += `👤 *Client:* ${name}%0A`;
                message += `📞 *Tél:* ${phone}%0A`;
                message += `📍 *Destination (Province):* ${province}%0A`;
                message += `💳 *Paiement:* ${paymentMethod} (Validé)%0A%0A`;
                message += `📦 *Articles :*%0A`;

                let subtotal = 0;
                cart.forEach(item => {
                    let itemSub = (parseInt(item.price.replace(/[^0-9]/g, "")) || 0) * item.quantity;
                    subtotal += itemSub;
                    message += `- ${item.name} (x${item.quantity}) : ${itemSub.toLocaleString()} FCFA%0A`;
                });

                const shippingFee = shippingRates[province] || 2000;
                let grandTotal = subtotal + shippingFee;

                message += `%0ASubtotal : ${subtotal.toLocaleString()} FCFA`;
                message += `%0ALivraison (${province}) : ${shippingFee.toLocaleString()} FCFA`;
                message += `%0A*Total Général : ${grandTotal.toLocaleString()} FCFA*`;

                const whatsappNumber = "24162000000"; // Numéro WhatsApp pro E2J

                // Injection dynamique du bouton WhatsApp dans la pop-up de succès
                const successCard = successModal.querySelector(".modal-card");
                successCard.innerHTML = `
                    <i class="fa-solid fa-circle-check" style="font-size: 3rem; color: #10b981; margin-bottom: 12px;"></i>
                    <h3 style="margin: 0 0 8px 0; font-size: 1.2rem; color: #0f172a;">Paiement Réussi !</h3>
                    <p style="font-size: 0.88rem; color: #64748b; margin: 0 0 20px 0; line-height: 1.4;">Votre commande est enregistrée. Cliquez ci-dessous pour l'envoyer au service client sur WhatsApp.</p>
                    <a href="https://wa.me/${whatsappNumber}?text=${message}" target="_blank" id="whatsapp-link-btn" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; background: #22c55e; color: white; padding: 12px; border-radius: 8px; text-decoration: none; font-weight: 600; box-sizing: border-box; box-shadow: 0 4px 10px rgba(34, 197, 94, 0.3);">
                        <i class="fa-brands fa-whatsapp" style="font-size: 1.2rem;"></i> Envoyer ma commande
                    </a>
                `;

                successModal.classList.add("active");

                // Optionnel : Vider le panier après la validation réussie
                localStorage.removeItem("e2j_cart");
                updateGlobalBadge();

            }, 2500);
        });
    }

    loadCart();
    updateGlobalBadge();
});
