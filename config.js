/* =========================================
   Furball Configuration
========================================= */

const Config = {

    siteName: "Furball",

    siteUrl:
        window.location.origin +
        window.location.pathname,

    currency: "€",

    telegramUsername: "Ad_astra_per_astera",

    /*
    Public Core endpoint configuration.
    Never place a secret or signing key in the frontend.
    */
    coreOrderApiUrl: "https://Furball-core.onrender.com/api/orders",
    coreCustomerApiUrl: "https://Furball-core.onrender.com/api/customer",
    coreFavoritesApiUrl: "https://Furball-core.onrender.com/api/favorites",

    /*
    Telegram Login OIDC configuration for the standalone Web app.
    The Client ID is public and is safe to expose in frontend code.
    Never place the Telegram Client Secret or bot token here.
    */
    telegramOidcClientId: "8970735353",

    /*
    Canonical production URI used by Furball for the Telegram Login
    popup/OIDC integration. It must be registered in @BotFather.
    */
    telegramOidcRedirectUri: "https://Furball-vintage.shop/",

    /*
    Short-lived browser state for the Telegram Login nonce.
    */
    telegramOidcNonceStorageKey: "Furball-telegram-oidc-nonce"

};

/* =========================================
   Categories Dictionary
   Единственное место, где задаются:
   - id: id карточки в index.html
   - label: текст под кругом и заголовок раздела
   - monogram: буква внутри круга
   - dataCategory: точное название категории в data.js / Google Sheets
========================================= */

const CATEGORIES_CONFIG = {
    new: {
        id: "new-count",
        label: "NEW",
        monogram: "N",
        icon: "getCategoryNew",
        dataCategory: null
    },
    petbed: {
        id: "petbed-count",
        label: "PET BED",
        monogram: "B",
        icon: "getCategoryPetBed",
        dataCategory: "PetBed"
    },
    pettoys: {
        id: "pettoys-count",
        label: "PET TOYS",
        monogram: "T",
        icon: "getCategoryPetToys",
        dataCategory: "PetToys"
    },
    petbowls: {
        id: "petbowls-count",
        label: "PET BOWLS",
        monogram: "W",
        icon: "getCategoryPetBowls",
        dataCategory: "PetBowls"
    },
    petgroom: {
        id: "petgroom-count",
        label: "PET GROOM",
        monogram: "G",
        icon: "getCategoryPetGroom",
        dataCategory: "PetGroom"
    },
    petacc: {
        id: "petacc-count",
        label: "PET ACC",
        monogram: "A",
        icon: "getCategoryPetAcc",
        dataCategory: "PetAcc"
    },
    pethome: {
        id: "pethome-count",
        label: "PET HOME",
        monogram: "H",
        icon: "getCategoryPetHome",
        dataCategory: "PetHome"
    },
    sale: {
        id: "sale-count",
        label: "SALE",
        monogram: "S",
        icon: "getCategorySale",
        dataCategory: null
    },
    archive: {
        id: "archive-count",
        label: "ARCHIVE",
        monogram: "R",
        icon: "getCategoryArchive",
        dataCategory: null
    },
};

/* =========================================
   Related Products
========================================= */

const RELATED_PRODUCTS_COUNT = 20;

/* =========================================
   Core Order Integration Modules
========================================= */

const orderClientScript =
document.createElement("script");

orderClientScript.src = "OrderClient.js";
orderClientScript.async = false;

document.head.appendChild(orderClientScript);

const orderIntegrationScript =
document.createElement("script");

orderIntegrationScript.src = "OrderIntegration.js";
orderIntegrationScript.async = false;

document.head.appendChild(orderIntegrationScript);
