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

    /*
    Public Core endpoint configuration.
    Never place a secret or signing key in the frontend.
    */
    coreOrderApiUrl: "",
    coreCustomerApiUrl: "",
    coreFavoritesApiUrl: "",

    /*
    Telegram Login OIDC configuration for the standalone Web app.
    The Client ID is public and is safe to expose in frontend code.
    Never place the Telegram Client Secret or bot token here.
    */
    telegramOidcClientId: "",

    /*
    Canonical production URI used by NewCatalog for the Telegram Login
    popup/OIDC integration. It must be registered in @BotFather.
    */
    telegramOidcRedirectUri: "",

    /*
    Short-lived browser state for the Telegram Login nonce.
    */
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
