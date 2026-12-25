// JTDC Hotel Photo Cards
// Adds approved property photographs to hotel results.

(function () {
    "use strict";

    const chatMessages = document.getElementById("chatMessages");

    if (!chatMessages || !window.JTDCHotelImages) {
        return;
    }

    function addPhotoToCard(card) {
        if (card.dataset.photoProcessed === "true") {
            return;
        }

        card.dataset.photoProcessed = "true";

        const heading = card.querySelector("h4");

        if (!heading) {
            return;
        }

        const hotelName = heading.textContent.trim();

        const image =
            window.JTDCHotelImages.createHotelImage(hotelName);

        if (!image) {
            return;
        }

        const wrapper = document.createElement("div");
        wrapper.className = "hotel-photo-wrapper";

        wrapper.appendChild(image);

        card.insertBefore(wrapper, card.firstChild);
    }

    function attachHotelPhotos() {
        const cards = chatMessages.querySelectorAll(
            ".hotel-card, .comparison-card"
        );

        cards.forEach(addPhotoToCard);
    }

    const observer = new MutationObserver(function () {
        attachHotelPhotos();
    });

    observer.observe(chatMessages, {
        childList: true,
        subtree: true
    });

    attachHotelPhotos();
})();
