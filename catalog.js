/*
=========================================================
PREVIA Catalog
Version: 1.0
Status: Development
=========================================================
*/

/* =========================================
   Subcategory Scroll State
========================================= */

let subcategoryScroll = {
  PetBed: 0,
  PetToys: 0,
  PetBowls: 0,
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
  subcategoryScroll.PetBed = 0;
  subcategoryScroll.PetToys = 0;
  subcategoryScroll.PetBowls = 0;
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
    { type: "category", params: { category: "PetToys", brand } },
    navigationMode,
  );
  currentView = "category";
  currentCategory = () => showPetToys(brand);
  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const PetToys = Sorting.apply(products
    .filter((product) => {
      if (product.category !== "PetToys") {
        return false;
      }

      if (brand === "ALL") {
        return true;
      }

      return product.brand.trim() === brand.trim();
    })
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)));

  const PetToysBrands = products.filter(
    (product) => product.category === "PetToys",
  );

  const brands = [
    ...new Set(
      products
        .filter((product) => product.category === "PetToys")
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
    <h2>PetToys</h2>
    <div class="products-grid">
`;

  PetToys.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("PetToys");
}

function showPetBed(brand = "ALL", navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "PetBed", brand } },
    navigationMode,
  );
  currentView = "category";
  currentCategory = () => showPetBed(brand);
  document.getElementById("home-new-products").innerHTML = "";
  if (navigationMode !== "restore") scrollToCatalog();
  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";
  const content = document.getElementById("content");

  const PetBed = Sorting.apply(products
    .filter((product) => {
      if (product.category !== "PetBed") {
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
        .filter((product) => product.category === "PetBed")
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

    <h2>PetBed</h2>

    <div class="products-grid">
`;

  PetBed.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("PetBed");
}

function showPetBowls(brand = "ALL", navigationMode = "auto") {
  beginListScreen(
    { type: "category", params: { category: "PetBowls", brand } },
    navigationMode,
  );
  currentView = "category";

  currentCategory = () => showPetBowls(brand);

  document.getElementById("home-new-products").innerHTML = "";

  if (navigationMode !== "restore") scrollToCatalog();

  document.getElementById("search-container").style.display = "block";
  document.getElementById("categories").style.display = "none";

  const content = document.getElementById("content");

  const PetBowls = Sorting.apply(products
    .filter((product) => {
      if (product.category !== "PetBowls") {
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
        .filter((product) => product.category === "PetBowls")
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

    <h2>PetBowls</h2>

    <div class="products-grid">
    `;

  PetBowls.forEach((product) => {
    html += renderProductCard(product);
  });

  html += `</div>`;

  content.innerHTML = html;

  restoreSubcategoryScroll("PetBowls");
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
      if (product.category !== "Окуляри") {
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
        .filter((product) => product.category === "Окуляри")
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
      if (product.category !== "Одяг") {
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
        .filter((product) => product.category === "Одяг")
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
      if (product.category !== "Декор") {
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
        .filter((product) => product.category === "Декор")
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

  const saleProducts = products.filter((product) => product.sale === true);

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
    .filter((product) => isNewProduct(product))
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
