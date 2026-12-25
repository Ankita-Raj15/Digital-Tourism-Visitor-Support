// JTDC Hotel Photo Mapping
// Photos extracted from the supplied hotel evaluation PPT.

(function () {
    "use strict";

    const IMAGE_FOLDER = "assets/images/";

    const HOTEL_IMAGES = {
        "Birsa Vihar, Ranchi": "birsa-vihar.jpg",

        "Baidyanath Vihar, Deoghar": "baidyanath-vihar.jpg",

        "Natraj Vihar, Deoghar": "natraj-vihar.jpg",

        "Sarovar Vihar, Patratu Lake Resort":
            "sarovar-vihar-patratu.jpg",

        "Paryatan Vihar Patratu":
            "paryatan-vihar-patratu.jpg",

        "Paryatan Vihar, Netarhat":
            "paryatan-vihar-netarhat.jpg",

        "Prabhat Vihar Deluxe, Netarhat":
            "prabhat-vihar-netarhat.jpg",

        "Paryatan Vihar, Khunti":
            "paryatan-vihar-khunti.jpg",

        "Basuki Vihar, Basukinath":
            "basuki-vihar.jpg",

        "Ratan Vihar, Dhanbad":
            "ratan-vihar.jpg",

        "Van Vihar, Betla":
            "van-vihar-betla.jpg",

        "Margiya Suvidha Kendra Bagodar, Giridih":
            "margiya-suvidha-kendra-bagodar.jpg"
    };

    function getHotelImage(hotelName) {
        const filename = HOTEL_IMAGES[hotelName];

        if (!filename) {
            return null;
        }

        return IMAGE_FOLDER + filename;
    }

    function createHotelImage(hotelName) {
        const imagePath = getHotelImage(hotelName);

        if (!imagePath) {
            return null;
        }

        const image = document.createElement("img");

        image.src = imagePath;
        image.alt = hotelName + " property photograph";
        image.className = "hotel-photo";
        image.loading = "lazy";

        image.onerror = function () {
            image.remove();
        };

        return image;
    }

    window.JTDCHotelImages = {
        getHotelImage,
        createHotelImage
    };
})();
