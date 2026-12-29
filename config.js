/* =========================================
   NewCatalog Configuration
========================================= */

const Config = {

    siteName: "NewCatalog",

    siteUrl:
        window.location.origin +
        window.location.pathname,

    currency: "€",

    telegramUsername: "Ad_astra_per_astera",

    /*
    Public Core endpoint configuration.
    Never place a secret or signing key in the frontend.
    */
    coreOrderApiUrl: "https://NewCatalog-core.onrender.com/api/orders",
    coreCustomerApiUrl: "https://NewCatalog-core.onrender.com/api/customer",
    coreFavoritesApiUrl: "https://NewCatalog-core.onrender.com/api/favorites",

    /*
    Telegram Login OIDC configuration for the standalone Web app.
    The Client ID is public and is safe to expose in frontend code.
    Never place the Telegram Client Secret or bot token here.
    */
    telegramOidcClientId: "8970735353",

    /*
    Canonical production URI used by NewCatalog for the Telegram Login
    popup/OIDC integration. It must be registered in @BotFather.
    */
    telegramOidcRedirectUri: "https://NewCatalog-vintage.shop/",

    /*
    Short-lived browser state for the Telegram Login nonce.
    */
    telegramOidcNonceStorageKey: "NewCatalog-telegram-oidc-nonce"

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
        dataCategory: null
    },
    petbed: {
        id: "petbed-count",
        label: "PET BED",
        monogram: "B",
        dataCategory: "PetBed"
    },
    pettoys: {
        id: "pettoys-count",
        label: "PET TOYS",
        monogram: "T",
        dataCategory: "PetToys"
    },
    petbowls: {
        id: "petbowls-count",
        label: "PET BOWLS",
        monogram: "W",
        dataCategory: "PetBowls"
    },
    glasses: {
        id: "glasses-count",
        label: "GLASSES",
        monogram: "G",
        dataCategory: "Окуляри"
    },
    apparel: {
        id: "apparel-count",
        label: "APPAREL",
        monogram: "A",
        dataCategory: "Одяг"
    },
    decor: {
        id: "decor-count",
        label: "DECOR",
        monogram: "D",
        dataCategory: "Декор"
    }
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
