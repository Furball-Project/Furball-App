/* =========================================
   NewCatalog Configuration
========================================= */

const Config = {

    siteName: "NewCatalog",

    siteUrl:
        window.location.origin +
        window.location.pathname,

    currency: "€",

    telegramUsername: "",

    // API services will be connected later.
    coreOrderApiUrl: "",
    coreCustomerApiUrl: "",
    coreFavoritesApiUrl: "",

    // Telegram Login will be configured later.
    telegramOidcClientId: "",
    telegramOidcRedirectUri: "",

    telegramOidcNonceStorageKey: "newcatalog-telegram-oidc-nonce"

};

/* =========================================
   Related Products
========================================= */

const RELATED_PRODUCTS_COUNT = 9;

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
