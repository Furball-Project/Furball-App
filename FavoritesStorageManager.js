/*
NewCatalog

FavoritesStorageManager.js

Favorites Storage Manager

Responsibility:

- Select the active Favorites Storage Provider.
- Provide customer identity when available.
- Keep provider selection outside Favorites business logic.
- Do not contain Favorites business logic.
- Do not communicate with APIs directly.
*/
const FavoritesStorageManager = (() => {

    function getProvider() {
    return LocalFavoritesStorage;
}

    function getCustomerId() {

        const identity =
            Identity.getCurrent();

        if (!identity) {

            return null;

        }

        return identity.customerId;

    }

    return {

        getProvider,

        getCustomerId

    };

})();
