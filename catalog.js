/*
=========================================================
NewCatalog Catalog
Version: 1.0
Status: Development
=========================================================
*/

/* =========================================
   Subcategory Scroll State
========================================= */

let subcategoryScroll = {
  petbed: 0,
  pettoys: 0,
  petbowls: 0,
  glasses: 0,
  apparel: 0,
  decor: 0,
};

function saveSubcategoryScroll(type) {
  const menu = document.querySelector(".subcategory-menu");
  if (!menu) return;
  subcategoryScroll[type] = menu.scrollLeft;
}

function restoreSubcategoryScroll(type) {
  requestAnimationFrame(() => {
    const menu = document.querySelector(".subcategory-menu");
    if (!menu) return;

    menu.scrollLeft = subcategoryScroll[type] || 0;

    if (!menu.dataset.scrollBound) {
      menu.dataset.scrollBound = "true";

      menu.addEventListener("scroll", () => {
        subcategoryScroll[type] = menu.scrollLeft;
      });

      menu.addEventListener(
        "wheel",
        (event) => {
          if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
            event.preventDefault();
            menu.scrollLeft += event.deltaY;
          }
        },
        { passive: false },
      );
    }
  });
}

function resetSubcategoryScroll() {
  subcategoryScroll.petbed = 0;
  subcategoryScroll.pettoys = 0;
  subcategoryScroll.petbowls = 0;
  subcategoryScroll.glasses = 0;
  subcategoryScroll.apparel = 0;
  subcategoryScroll.decor = 0;
}

function isNewProduct(product) {
  const addedDate = new Date(product.dateAdded);

  const today = new Date();

  const diffDays = (today - addedDate) / (1000 * 60 * 60 * 24);

  return diffDays <= 7;
}

function showPetToys(brand = "ALL", navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "pettoys", brand } },
    navigationMode,
  );
  currentView = "category";
  currentCategory = () => showPetToys(brand);
  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const targetCategory = CATEGORIES_CONFIG.pettoys.dataCategory;

  const pettoys = Sorting.apply(products
    .filter((product) => {
      if (product.category !== targetCategory || product.status === "sold") {
        return false;
      }

      if (brand === "ALL") {
        return true;
      }

      return product.brand.trim() === brand.trim();
    })
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)));

  const brands = [
    ...new Set(
      products
        .filter((product) => product.category === targetCategory && product.status !== "sold")
        .map((product) => product.brand.trim()),
    ),
  ].sort((a, b) => a.localeCompare(b));

  let html = `
    <div class="top-actions">

<div class="subcategory-menu">

    <div
        class="subcategory-btn all-btn ${brand === "ALL" ? "active" : ""}"
        onclick="showPetToys('ALL')">

        ALL

    </div>

    ${brands
      .map(
        (item) => `

        <div
            class="subcategory-btn ${brand === item ? "active" : ""}"
            onclick="showPetToys('${item}')">

            ${item}

        </div>

    `,
      )
      .join("")}

</div>

</div>
    <h2>${CATEGORIES_CONFIG.pettoys.label}</h2>
    <div class="products-grid">
`;

  pettoys.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("pettoys");
}

function showPetBed(brand = "ALL", navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "petbed", brand } },
    navigationMode,
  );
  currentView = "category";
  currentCategory = () => showPetBed(brand);
  document.getElementById("home-new-products").innerHTML = "";
  if (navigationMode !== "restore") scrollToCatalog();
  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";
  const content = document.getElementById("content");

  const targetCategory = CATEGORIES_CONFIG.petbed.dataCategory;

  const petbed = Sorting.apply(products
    .filter((product) => {
      if (product.category !== targetCategory || product.status === "sold") {
        return false;
      }

      if (brand === "ALL") {
        return true;
      }

      return product.brand.trim() === brand.trim();
    })
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)));

  const brands = [
    ...new Set(
      products
        .filter((product) => product.category === targetCategory && product.status !== "sold")
        .map((product) => product.brand.trim()),
    ),
  ].sort((a, b) => a.localeCompare(b));

  let html = `
    <div class="top-actions">

<div class="subcategory-menu">

    <div
        class="subcategory-btn all-btn ${brand === "ALL" ? "active" : ""}"
        onclick="showPetBed('ALL')">

        ALL

    </div>

    ${brands
      .map(
        (item) => `

        <div
            class="subcategory-btn ${brand === item ? "active" : ""}"
            onclick="showPetBed('${item}')">

            ${item}

        </div>

    `,
      )
      .join("")}

</div>

    </div>

    <h2>${CATEGORIES_CONFIG.petbed.label}</h2>

    <div class="products-grid">
`;

  petbed.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("petbed");
}

function showPetBowls(brand = "ALL", navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "petbowls", brand } },
    navigationMode,
  );
  currentView = "category";

  currentCategory = () => showPetBowls(brand);

  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const targetCategory = CATEGORIES_CONFIG.petbowls.dataCategory;

  const petbowls = Sorting.apply(products
    .filter((product) => {
      if (product.category !== targetCategory || product.status === "sold") {
        return false;
      }

      if (brand === "ALL") {
        return true;
      }

      return product.brand.trim() === brand.trim();
    })
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)));

  const brands = [
    ...new Set(
      products
        .filter((product) => product.category === targetCategory && product.status !== "sold")
        .map((product) => product.brand.trim()),
    ),
  ].sort((a, b) => a.localeCompare(b));

  let html = `
    <div class="top-actions">

        <div class="subcategory-menu">

            <div
                class="subcategory-btn all-btn ${brand === "ALL" ? "active" : ""}"
                onclick="showPetBowls('ALL')"
            >
                ALL
            </div>

            ${brands
              .map(
                (item) => `

                <div
                    class="subcategory-btn ${brand === item ? "active" : ""}"
                    onclick="showPetBowls('${item}')"
                >
                    ${item}
                </div>

            `,
              )
              .join("")}

        </div>

    </div>

    <h2>${CATEGORIES_CONFIG.petbowls.label}</h2>

    <div class="products-grid">
    `;

  petbowls.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("petbowls");
}

function showGlasses(brand = "ALL", navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "glasses", brand } },
    navigationMode,
  );
  currentView = "category";

  currentCategory = () => showGlasses(brand);

  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const glasses = Sorting.apply(products
    .filter((product) => {
      if (product.category !== "Окуляри" || product.status === "sold") {
        return false;
      }

      if (brand === "ALL") {
        return true;
      }

      return product.brand.trim() === brand.trim();
    })
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)));

  const brands = [
    ...new Set(
      products
        .filter((product) => product.category === "Окуляри" && product.status !== "sold")
        .map((product) => product.brand.trim()),
    ),
  ].sort((a, b) => a.localeCompare(b));

  let html = `
    <div class="top-actions">

        <div class="subcategory-menu">

            <div
                class="subcategory-btn all-btn ${brand === "ALL" ? "active" : ""}"
                onclick="showGlasses('ALL')"
            >
                ALL
            </div>

            ${brands
              .map(
                (item) => `

                <div
                    class="subcategory-btn ${brand === item ? "active" : ""}"
                    onclick="showGlasses('${item}')"
                >
                    ${item}
                </div>

            `,
              )
              .join("")}

        </div>

    </div>

    <h2>GLASSES</h2>

    <div class="products-grid">
    `;

  glasses.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("glasses");
}

function showApparel(brand = "ALL", navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "apparel", brand } },
    navigationMode,
  );
  currentView = "category";

  currentCategory = () => showApparel(brand);

  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const apparel = Sorting.apply(products
    .filter((product) => {
      if (product.category !== "Одяг" || product.status === "sold") {
        return false;
      }

      if (brand === "ALL") {
        return true;
      }

      return product.brand.trim() === brand.trim();
    })
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)));

  const brands = [
    ...new Set(
      products
        .filter((product) => product.category === "Одяг" && product.status !== "sold")
        .map((product) => product.brand.trim()),
    ),
  ].sort((a, b) => a.localeCompare(b));

  let html = `
    <div class="top-actions">

        <div class="subcategory-menu">

            <div
                class="subcategory-btn all-btn ${brand === "ALL" ? "active" : ""}"
                onclick="showApparel('ALL')"
            >
                ALL
            </div>

            ${brands
              .map(
                (item) => `

                <div
                    class="subcategory-btn ${brand === item ? "active" : ""}"
                    onclick="showApparel('${item}')"
                >
                    ${item}
                </div>

            `,
              )
              .join("")}

        </div>

    </div>

    <h2>APPAREL</h2>

    <div class="products-grid">
    `;

  apparel.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("apparel");
}

function showDecor(brand = "ALL", navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "decor", brand } },
    navigationMode,
  );
  currentView = "category";

  currentCategory = () => showDecor(brand);

  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const decor = Sorting.apply(products
    .filter((product) => {
      if (product.category !== "Декор" || product.status === "sold") {
        return false;
      }

      if (brand === "ALL") {
        return true;
      }

      return product.brand.trim() === brand.trim();
    })
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)));

  const brands = [
    ...new Set(
      products
        .filter((product) => product.category === "Декор" && product.status !== "sold")
        .map((product) => product.brand.trim()),
    ),
  ].sort((a, b) => a.localeCompare(b));

  let html = `
    <div class="top-actions">

        <div class="subcategory-menu">

            <div
                class="subcategory-btn all-btn ${brand === "ALL" ? "active" : ""}"
                onclick="showDecor('ALL')"
            >
                ALL
            </div>

            ${brands
              .map(
                (item) => `

                <div
                    class="subcategory-btn ${brand === item ? "active" : ""}"
                    onclick="showDecor('${item}')"
                >
                    ${item}
                </div>

            `,
              )
              .join("")}

        </div>

    </div>

    <h2>DECOR</h2>

    <div class="products-grid">
    `;

  decor.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("decor");
}

function showSale(navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "sale" } },
    navigationMode,
  );
  currentView = "category";
  currentCategory = showSale;

  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "none";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const saleProducts = products.filter(
    (product) => product.sale === true && product.status !== "sold",
  );

  let html = `
        <div class="top-actions">
        </div>

        <h2>SALE</h2>

        <div class="products-grid">
    `;

  saleProducts.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `
        </div>
    `;

  content.innerHTML = html;
}

function showArchive(navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "archive" } },
    navigationMode,
  );
  currentView = "category";
  currentCategory = showArchive;

  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "none";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const archivedProducts = products
    .filter((product) => product.status === "sold")
    .reverse();

  let html = `
        <div class="archive-view">
            <div class="top-actions"></div>

            <h2>ARCHIVE</h2>
            <p class="archive-subtitle">Знайшли своїх власників</p>

            <div class="products-grid">
    `;

  archivedProducts.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `
            </div>
        </div>
    `;

  content.innerHTML = html;
}

function showNewProducts(navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "new" } },
    navigationMode,
  );
  currentView = "category";
  currentCategory = showNewProducts;
  document.getElementById("home-new-products").innerHTML = "";
  if (navigationMode !== "restore") scrollToCatalog();
  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";
  const content = document.getElementById("content");

  const newProducts = Sorting.apply(products
    .filter((product) => isNewProduct(product) && product.status !== "sold")
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)));

  let html = `
    <div class="top-actions">

    </div>
    <h2>Recent Discoveries</h2>
    <div class="products-grid">
`;

  newProducts.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;
}
