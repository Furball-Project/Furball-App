# NewCatalog Vintage App

Frontend of the NewCatalog ecosystem.

NewCatalog Vintage App is a lightweight storefront for publishing vintage watches and jewelry.

The application is generated from NewCatalog CMS and published automatically through GitHub Pages.

## Features

- Responsive catalog
- Product pages
- Favorites
- Local Favorites for anonymous users
- Cloud Favorites for authenticated customers
- Telegram Mini App
- Customer identity
- Customer Platform
- Search
- Image gallery
- Era Timeline
- Automatic data publishing from NewCatalog CMS

## Architecture

NewCatalog follows a modular architecture.

Each module has a single responsibility.

The application receives all product data from NewCatalog CMS.

The storefront has two major runtime layers:

```
Public UI
    |
    +--> Home
    +--> Catalog
    +--> Product
    +--> Search
    +--> Gallery
    +--> Cart

Personalization
    |
    +--> TelegramBridge
    +--> Customer
    +--> Identity
    +--> Favorites
```

The public storefront is initialized independently from Customer personalization.

---

# Customer Platform

The Customer Platform provides persistent personalization without requiring a traditional account.

Current infrastructure includes:

- Telegram Customer identification;
- Customer persistence;
- Identity;
- Cloud Favorites;
- Local Favorites for anonymous users.

The Customer Platform is optional for public browsing.

The application uses two readiness boundaries:

```
UI_READY
```

for the public storefront and:

```
PERSONALIZATION_READY
```

for Customer and Favorites initialization.

Customer restoration must not block Home, Catalog or public scrolling.

---

# Favorites

Anonymous users use browser Local Storage.

Authenticated users use Cloud Favorites.

The provider is selected through the current Customer Identity.

Cloud Favorites are synchronized through:

```
Vintage App
    ↓
FavoritesClient
    ↓
NewCatalog Core
    ↓
NewCatalog CMS
    ↓
Google Sheets
```

---

# Documentation

Important architecture documents:

- `Architecture.md`
- `Customer Login Flow.md`
- `Customer Platform Architecture.md`
- `Startup Lifecycle.md`
- `PUBLIC_API.md`
- `STORAGE_PROVIDER.md`
- `Technical_Passport.md`
- `Workflow.md`

---

## Repository

This repository contains only the public storefront.

Content management, validation, publishing and media synchronization are performed by NewCatalog CMS.

---

## License

This project is proprietary software.

See the LICENSE and NOTICE.md files for licensing information.
