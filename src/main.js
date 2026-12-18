import {
  fetchCategoryList,
  fetchTopBooks,
  fetchBooksByCategory,
  fetchBookById,
} from "./api.js";

import avatarImg from './assets/avatar.jpg';
import linkBookImg from './assets/link_book.png';
import amazonLogoImg from './assets/amazon_logo.png';

const DEFAULT_CATEGORY = "All Categories";
const SHOPPING_LIST_KEY = "shoppingList";

const categoryListEl = document.querySelector("#category-list");
const categoryNameText = document.querySelector("#category-name-text");
const grid = document.querySelector("#books-grid");
const menuToggle = document.querySelector("#menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const themeToggle = document.querySelector("#theme-toggle");
const modal = document.querySelector("#book-modal");
const modalContent = document.querySelector("#modal-content");
const SIGNUP_PAGE_URL = "./signup.html";
const AUTH_STORAGE_KEY = "bookshelfAuthUser";

function getAuthUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.loggedIn ? parsed : null;
  } catch {
    return null;
  }
}

function setAuthUser(userData) {
  if (!userData) {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } else {
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        ...userData,
        loggedIn: true,
      }),
    );
  }

  syncMobileMenuAuthState();
}

function getAvatarFallbackUrl() {
  return avatarImg;
}

function syncMobileMenuAuthState() {
  const guestView = document.querySelector("#guest-menu-view");
  const authView = document.querySelector("#auth-menu-view");
  const usernameEl = document.querySelector("#menu-username");
  const mobileAvatarEl = document.querySelector("#menu-user-avatar");

  const desktopGuestEl = document.querySelector("#desktop-guest-profile");
  const desktopAuthEl = document.querySelector("#desktop-auth-profile");
  const desktopUsernameEl = document.querySelector("#desktop-username");
  const desktopAvatarEl = document.querySelector("#desktop-user-avatar");
  const desktopDropdownEl = document.querySelector("#desktop-user-dropdown");

  const user = getAuthUser();
  const isLoggedIn = Boolean(user);

  if (guestView) guestView.hidden = isLoggedIn;
  if (authView) authView.hidden = !isLoggedIn;

  if (usernameEl) {
    usernameEl.textContent = isLoggedIn && user?.name ? user.name : "";
  }

  if (mobileAvatarEl) {
    if (isLoggedIn && user?.avatar) {
      mobileAvatarEl.src = getSafeUrl(user.avatar);
      mobileAvatarEl.hidden = false;
    } else if (isLoggedIn) {
      mobileAvatarEl.src = getAvatarFallbackUrl();
      mobileAvatarEl.hidden = false;
    } else {
      mobileAvatarEl.removeAttribute("src");
      mobileAvatarEl.hidden = true;
    }
  }

  if (desktopGuestEl) desktopGuestEl.hidden = isLoggedIn;
  if (desktopAuthEl) desktopAuthEl.hidden = !isLoggedIn;

  if (desktopUsernameEl) {
    desktopUsernameEl.textContent = isLoggedIn && user?.name ? user.name : "";
  }

  if (desktopAvatarEl) {
    if (isLoggedIn && user?.avatar) {
      desktopAvatarEl.src = getSafeUrl(user.avatar);
      desktopAvatarEl.hidden = false;
    } else if (isLoggedIn) {
      desktopAvatarEl.src = getAvatarFallbackUrl();
      desktopAvatarEl.hidden = false;
    } else {
      desktopAvatarEl.removeAttribute("src");
      desktopAvatarEl.hidden = true;
    }
  }

  if (!isLoggedIn && desktopDropdownEl) {
    desktopDropdownEl.hidden = true;
  }
}

document
  .querySelector("#menu-signup-btn")
  ?.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = SIGNUP_PAGE_URL;
  });

document
  .querySelector("#desktop-user-menu-btn")
  ?.addEventListener("click", () => {
    const dropdown = document.querySelector("#desktop-user-dropdown");
    const btn = document.querySelector("#desktop-user-menu-btn");
    if (!dropdown || !btn) return;
    const nextHidden = !dropdown.hidden;
    dropdown.hidden = nextHidden;
    btn.setAttribute("aria-expanded", String(!nextHidden));
  });

document.addEventListener("click", (event) => {
  const logoutBtn = event.target.closest(
    "#logout-btn, #desktop-logout-btn, .logout-btn",
  );
  if (!logoutBtn) return;

  setAuthUser(null);
  mobileMenu?.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
});

let activeCategory = DEFAULT_CATEGORY;
let lastFocusedElement = null;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getSafeUrl(value) {
  if (!value) return "#";

  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}

function getBookDedupeKey(book) {
  const title = String(book?.title ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
  const author = String(book?.author ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();

  return `${title}::${author}`;
}

function deduplicateBooks(books) {
  if (!Array.isArray(books)) return [];
  const seen = new Set();

  return books.filter((book) => {
    if (!book) return false;
    const key = getBookDedupeKey(book);

    if (!key || key === "::" || seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

function getRowBookLimit() {
  if (window.innerWidth >= 1025) return 5;
  if (window.innerWidth >= 768) return 3;
  return 1;
}

function getShoppingList() {
  try {
    const value = localStorage.getItem(SHOPPING_LIST_KEY);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? deduplicateBooks(parsed) : [];
  } catch {
    return [];
  }
}

function saveShoppingList(books) {
  const uniqueBooks = deduplicateBooks(books);
  localStorage.setItem(SHOPPING_LIST_KEY, JSON.stringify(uniqueBooks));
}

function getBookId(book) {
  return String(book?._id ?? book?.id ?? "");
}

function updatePageTitle(selectedCategory) {
  if (!categoryNameText) return;
  categoryNameText.textContent =
    selectedCategory === DEFAULT_CATEGORY ? "Best Sellers" : selectedCategory;
}

function renderCategories(categories) {
  if (!categoryListEl) return;
  const uniqueCategories = [...new Set(categories.filter(Boolean))];
  const allCategories = [DEFAULT_CATEGORY, ...uniqueCategories];

  categoryListEl.innerHTML = allCategories
    .map((category) => {
      const isActive = category === activeCategory;
      return ` <li> <button type="button"
      class="category-item ${isActive ? "active" : ""}"
      data-category="${escapeHtml(category)}"
      aria-current="${isActive ? "true" : "false"}"> ${escapeHtml(category)}
</button> </li> `;
    })
    .join("");
}

function createBookCardMarkup(
  book,
  categoryLabel = "",
  showCategoryBadge = false,
) {
  const title = book.title ?? "No title";
  const author = book.author ?? "Unknown author";
  const cover = book.book_image ?? "https://placehold.co/335x485?text=No+Cover";
  const id = getBookId(book);
  const resolvedCategory = book.list_name || categoryLabel;

  return `<article class="book-card"
    data-id="${escapeHtml(id)}"
    tabindex="0"
    role="button"
    aria-label="View ${escapeHtml(title)} details">
    ${
      showCategoryBadge && resolvedCategory
        ? `<p class="book-category-label">${escapeHtml(resolvedCategory)}</p>`
        : ""
    }
    <img src="${getSafeUrl(cover)}" alt="${escapeHtml(title)}" loading="lazy" />
    <h3 class="book-card-title">${escapeHtml(title)}</h3>
    <p class="book-card-author">${escapeHtml(author)}</p>
  </article>`;
}

function renderTopBooks(topBooksData) {
  if (!grid) return;

  const groups = Array.isArray(topBooksData)
    ? topBooksData
    : Array.isArray(topBooksData?.results)
      ? topBooksData.results
      : [];

  if (groups.length === 0) {
    grid.innerHTML = '<p class="status-message">No books found.</p>';
    return;
  }

  const limit = getRowBookLimit();
  const seen = new Set();

  const sectionsHtml = groups
    .map((categoryGroup) => {
      const groupTitle = String(categoryGroup.list_name ?? "").trim();

      const uniqueGroupBooks = deduplicateBooks(categoryGroup.books ?? [])
        .filter((book) => {
          const key = getBookDedupeKey(book);
          if (!key || key === "::" || seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .slice(0, limit);

      if (uniqueGroupBooks.length === 0) return "";

      const booksMarkup = uniqueGroupBooks
        .map((book) => createBookCardMarkup(book, "", false))
        .join("");

      return `
        <section class="category-section">
          ${groupTitle ? `<h2 class="category-section-title">${escapeHtml(groupTitle)}</h2>` : ""}
          <div class="category-books-row">
            ${booksMarkup}
          </div>
          ${groupTitle ? `<button type="button" class="card-see-more-btn" data-category="${escapeHtml(groupTitle)}">SEE MORE</button>` : ""}
        </section>
      `;
    })
    .filter(Boolean)
    .join("");

  grid.innerHTML =
    sectionsHtml || '<p class="status-message">No books found.</p>';
}

function renderCategoryBooks(books) {
  if (!grid) return;

  const list = Array.isArray(books)
    ? books
    : Array.isArray(books?.results)
      ? books.results
      : [];

  const uniqueBooks = deduplicateBooks(list);

  if (uniqueBooks.length === 0) {
    grid.innerHTML =
      '<p class="status-message">No books found in this category.</p>';
    return;
  }

  grid.innerHTML = ` <div class="category-books-grid">${uniqueBooks.map((book) => createBookCardMarkup(book, "", false)).join("")}</div>`;
}

function renderShoppingList() {
  if (!grid) return;
  const books = deduplicateBooks(getShoppingList());
  activeCategory = "Shopping List";
  updatePageTitle("Shopping List");
  updateShoppingListCount();

  categoryListEl?.querySelectorAll(".category-item").forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-current", "false");
  });

  if (books.length === 0) {
    grid.innerHTML =
      '<p class="status-message">Your shopping list is empty.</p>';
    return;
  }

  grid.innerHTML = ` <div class="category-books-grid">${books.map((book) => createBookCardMarkup(book, "", false)).join("")}
</div>`;
}

async function loadBooksByCategory(category) {
  if (!category || !grid) return;
  activeCategory = category;
  updatePageTitle(activeCategory);

  categoryListEl?.querySelectorAll(".category-item").forEach((item) => {
    const isActive = item.dataset.category === activeCategory;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-current", isActive ? "true" : "false");
  });

  grid.innerHTML = '<p class="status-message">Loading...</p>';

  try {
    const data =
      activeCategory === DEFAULT_CATEGORY
        ? await fetchTopBooks()
        : await fetchBooksByCategory(activeCategory);
    activeCategory === DEFAULT_CATEGORY
      ? renderTopBooks(data)
      : renderCategoryBooks(data);
  } catch (error) {
    console.error(error);
    grid.innerHTML =
      '<p class="status-message" role="alert">The books could not be loaded. Please try again.</p>';
  }
}

function closeBookModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  lastFocusedElement?.focus();
}

function openBookModal() {
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".book-modal-close")?.focus();
}

function renderBookModal(book) {
  if (!modalContent) return;

  const id = getBookId(book);
  const title = book.title ?? "No title";
  const author = book.author ?? "Unknown author";
  const cover = book.book_image ?? "https://placehold.co/280x360?text=No+Cover";
  const description =
    book.description?.trim() || "No description is available for this book.";
  const amazonLink = Array.isArray(book.buy_links)
    ? book.buy_links.find((link) => link.name?.toLowerCase() === "amazon")
    : null;
  const storeUrl = getSafeUrl(amazonLink?.url || book.amazon_product_url);
  const isInList = getShoppingList().some((item) => getBookId(item) === id);

  modalContent.innerHTML = ` <div class="modal-book-body"><img src="${getSafeUrl(cover)}" alt="${escapeHtml(title)}" class="modal-book-cover" /><div class="modal-book-info"><h2 id="modal-book-title" class="modal-book-title">${escapeHtml(title)}

  </h2><p class="modal-book-author">${escapeHtml(author)}

  </p><p class="modal-book-description">${escapeHtml(description)}

  </p><div class="modal-buy-links"><a href="${storeUrl}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="${amazonLogoImg}" alt="Amazon" /></a><a href="${storeUrl}" target="_blank" rel="noopener noreferrer" class="modal-store-link" aria-label="Open book store"><img src="${linkBookImg}" alt="Store" /></a></div></div></div><div class="modal-action-area"><button type="button" id="add-to-shopping-list-btn" class="modal-add-btn ${isInList ? "is-added" : ""}" data-id="${escapeHtml(id)}">${isInList ? "REMOVE FROM THE SHOPPING LIST" : "ADD TO SHOPPING LIST"}

  </button><p id="modal-added-notice" class="modal-added-notice"${isInList ? "" : "hidden"}>Congratulations ! You have added the book to the shopping list. To delete,
  press "Remove from the shopping list" . </p></div>`;

  const addButton = modalContent.querySelector("#add-to-shopping-list-btn");
  const notice = modalContent.querySelector("#modal-added-notice");

  addButton?.addEventListener("click", () => {
    const currentList = getShoppingList();
    const exists = currentList.some((item) => getBookId(item) === id);

    if (exists) {
      saveShoppingList(currentList.filter((item) => getBookId(item) !== id));
      addButton.textContent = "ADD TO SHOPPING LIST";
      addButton.classList.remove("is-added");
      if (notice) notice.hidden = true;
      if (activeCategory === "Shopping List") renderShoppingList();
    } else {
      saveShoppingList([...currentList, book]);
      addButton.textContent = "REMOVE FROM THE SHOPPING LIST";
      addButton.classList.add("is-added");
      if (notice) notice.hidden = false;
    }
  });
}

async function openBookById(bookId) {
  if (!bookId) return;

  try {
    const book = await fetchBookById(bookId);
    renderBookModal(book);
    openBookModal();
  } catch (error) {
    console.error(error);
  }
}

categoryListEl?.addEventListener("click", (event) => {
  const button = event.target.closest(".category-item");
  if (button) loadBooksByCategory(button.dataset.category);
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = '/project-bookshelf/shopping-list.html';
  });
});

grid?.addEventListener("click", (event) => {
  const seeMoreBtn = event.target.closest(".card-see-more-btn");

  if (seeMoreBtn?.dataset.category) {
    loadBooksByCategory(seeMoreBtn.dataset.category);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    return;
  }

  const card = event.target.closest(".book-card");
  const bookId = card?.dataset.id;
  if (bookId) openBookById(bookId);
});

grid?.addEventListener("keydown", (event) => {
  if (!["Enter", " "].includes(event.key)) return;
  const card = event.target.closest(".book-card");

  if (card?.dataset.id) {
    event.preventDefault();
    openBookById(card.dataset.id);
  }
});

menuToggle?.addEventListener("click", () => {
  const isOpen = mobileMenu?.classList.toggle("open");
  document.body.classList.toggle("menu-open", Boolean(isOpen));
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

themeToggle?.addEventListener("change", () => {
  const isDark = themeToggle.checked;
  document.body.classList.toggle("dark-theme", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

modal?.addEventListener("click", (event) => {
  if (event.target.closest("[data-modal-close]")) closeBookModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (modal && !modal.hidden) closeBookModal();
    else if (mobileMenu?.classList.contains("open")) {
      mobileMenu.classList.remove("open");
      document.body.classList.remove("menu-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  }
});

let lastRowLimit = getRowBookLimit();

window.addEventListener("resize", () => {
  const currentLimit = getRowBookLimit();

  if (currentLimit !== lastRowLimit) {
    lastRowLimit = currentLimit;

    if (activeCategory === DEFAULT_CATEGORY) {
      loadBooksByCategory(DEFAULT_CATEGORY);
    }
  }
});

const scrollTopBtn = document.querySelector("#scroll-top-btn");

window.addEventListener("scroll", () => {
  if (!scrollTopBtn) return;

  if (window.innerWidth >= 768) {
    scrollTopBtn.hidden = true;
    return;
  }

  const nearBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 80;

  scrollTopBtn.hidden = !nearBottom;
});

scrollTopBtn?.addEventListener("click", () => {
  scrollTopBtn.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function initSupportUkraineScroll() {
  const listEl = document.querySelector("#support-list");
  const scrollBtn = document.querySelector("#support-scroll-btn");
  if (!listEl || !scrollBtn) return;

  let isScrolledDown = false;

  const syncButtonState = () => {
    scrollBtn.classList.toggle("is-up", isScrolledDown);
    scrollBtn.setAttribute(
      "aria-label",
      isScrolledDown ? "Scroll support list up" : "Scroll support list down",
    );
  };

  scrollBtn.addEventListener("click", () => {
    isScrolledDown = !isScrolledDown;

    listEl.scrollTo({
      top: isScrolledDown ? listEl.scrollHeight : 0,
      behavior: "smooth",
    });
    syncButtonState();
  });

  listEl.addEventListener("scroll", () => {
    const atBottom =
      Math.ceil(listEl.scrollTop + listEl.clientHeight) >=
      listEl.scrollHeight - 2;
    const atTop = listEl.scrollTop <= 2;
    isScrolledDown = atBottom || (!atTop && isScrolledDown);
    if (atTop) isScrolledDown = false;
    syncButtonState();
  });
}

window.addEventListener("DOMContentLoaded", async () => {
  const savedTheme = localStorage.getItem("theme");
  if (themeToggle) themeToggle.checked = savedTheme === "dark";
  document.body.classList.toggle("dark-theme", savedTheme === "dark");
  syncMobileMenuAuthState();
  initSupportUkraineScroll();

  const params = new URLSearchParams(window.location.search);

  if (params.get("menu") === "open" && mobileMenu && menuToggle) {
    mobileMenu.classList.add("open");
    document.body.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");

    window.history.replaceState(
      {},

      "",
      window.location.pathname,
    );
  }

  try {
    const categories = await fetchCategoryList();
    renderCategories(
      categories.map((item) =>
        typeof item === "string" ? item : item.list_name,
      ),
    );
  } catch (error) {
    console.error(error);
    renderCategories([]);
  }

  await loadBooksByCategory(DEFAULT_CATEGORY);
});
