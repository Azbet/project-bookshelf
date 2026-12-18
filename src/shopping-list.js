import avatarImg from './assets/avatar.jpg';
import linkBookImg from './assets/link_book.png';
import amazonLogoImg from './assets/amazon_logo.png';

const SHOPPING_LIST_KEY = "shoppingList";
const ITEMS_PER_PAGE = 4;
let currentPage = 1;

function getShoppingList() {
  try {
    const value = localStorage.getItem(SHOPPING_LIST_KEY);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveShoppingList(list) {
  localStorage.setItem(SHOPPING_LIST_KEY, JSON.stringify(list));
  updateShoppingListCount();
}

function updateShoppingListCount() {
  const count = String(getShoppingList().length);
  const countEl = document.querySelector("#shopping-list-count");
  if (countEl) countEl.textContent = count;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getSafeUrl(value, fallback = "#") {
  if (!value) return fallback;
  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : fallback;
  } catch {
    return fallback;
  }
}

function renderShoppingList() {
  const cardsContainer = document.querySelector("#shopping-cart-cards");
  const paginationContainer = document.querySelector("#shopping-pagination");
  const emptyStateContainer = document.querySelector("#shopping-empty-state");

  if (!cardsContainer) return;

  const list = getShoppingList();

  if (list.length === 0) {
    cardsContainer.innerHTML = "";
    paginationContainer.hidden = true;
    emptyStateContainer.hidden = false;
    return;
  }

  emptyStateContainer.hidden = true;
  paginationContainer.hidden = false;

  const totalPages = Math.ceil(list.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = list.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  cardsContainer.innerHTML = pageItems
    .map((book) => {
      const id = book._id || book.id || "";
      const title = book.title || "No Title";
      const category = book.list_name || "General";
      const desc =
        book.description || "No description available for this book.";
      const author = book.author || "Unknown Author";
      const cover =
        book.book_image || "https://placehold.co/100x142?text=No+Cover";
      const amazonUrl = getSafeUrl(
        book.buy_links?.find((link) => link.name?.toLowerCase() === "amazon")
          ?.url,
        "#",
      );

      return `
        <article class="shopping-card" data-id="${escapeHtml(id)}">
          <button type="button" class="shopping-card-delete-btn" data-action="delete" aria-label="Remove book">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          
          <img src="${getSafeUrl(cover, "https://placehold.co/100x142?text=No+Cover")}" alt="${escapeHtml(title)}" class="shopping-card-cover" />
          
          <div class="shopping-card-info">
            <h2 class="shopping-card-title">${escapeHtml(title)}</h2>
            <p class="shopping-card-category">${escapeHtml(category)}</p>
            <p class="shopping-card-desc">${escapeHtml(desc)}</p>
            
            <div class="shopping-card-footer">
              <span class="shopping-card-author">${escapeHtml(author)}</span>
              <div class="shopping-card-links">
                <a href="${amazonUrl}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="${amazonLogoImg}" alt="Amazon"/></a>
                <a href="${amazonUrl}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="${linkBookImg}" alt="Another Store"/></a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  renderPagination(totalPages, list.length);
}

function renderPagination(totalPages, totalItems) {
  const paginationContainer = document.querySelector("#shopping-pagination");
  if (!paginationContainer) return;

  if (totalItems <= ITEMS_PER_PAGE || totalPages <= 1) {
    paginationContainer.hidden = true;
    paginationContainer.innerHTML = "";
    return;
  }

  paginationContainer.hidden = false;

  let html = `
    <button type="button" class="pag-btn nav-btn-icon" data-page="first" ${currentPage === 1 ? "disabled" : ""}>&laquo;</button>
    <button type="button" class="pag-btn nav-btn-icon" data-page="prev" ${currentPage === 1 ? "disabled" : ""}>&lt;</button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    html += `
      <button type="button" class="pag-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>
    `;
  }

  html += `
    <button type="button" class="pag-btn nav-btn-icon" data-page="next" ${currentPage === totalPages ? "disabled" : ""}>&gt;</button>
    <button type="button" class="pag-btn nav-btn-icon" data-page="last" ${currentPage === totalPages ? "disabled" : ""}>&raquo;</button>
  `;

  paginationContainer.innerHTML = html;
}

document
  .querySelector("#shopping-cart-cards")
  ?.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest('[data-action="delete"]');
    if (!deleteBtn) return;

    const card = deleteBtn.closest(".shopping-card");
    const bookId = card?.dataset.id;
    if (!bookId) return;

    let list = getShoppingList();
    list = list.filter(
      (book) => String(book._id || book.id || "") !== String(bookId),
    );
    saveShoppingList(list);

    renderShoppingList();
  });

document
  .querySelector("#shopping-pagination")
  ?.addEventListener("click", (e) => {
    const btn = e.target.closest(".pag-btn");
    if (!btn || btn.disabled) return;

    const list = getShoppingList();
    const totalPages = Math.ceil(list.length / ITEMS_PER_PAGE);
    const target = btn.dataset.page;

    if (target === "first") currentPage = 1;
    else if (target === "prev") currentPage = Math.max(1, currentPage - 1);
    else if (target === "next")
      currentPage = Math.min(totalPages, currentPage + 1);
    else if (target === "last") currentPage = totalPages;
    else currentPage = Number(target);

    renderShoppingList();
  });

  function syncShoppingListAvatars() {
  let user = null;
  try {
    const raw = localStorage.getItem("bookshelfAuthUser");
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed?.loggedIn) user = parsed;
  } catch {
    user = null;
  }

  const desktopAvatar = document.querySelector("#desktop-user-avatar");
  const mobileAvatar = document.querySelector("#menu-user-avatar");

  [desktopAvatar, mobileAvatar].forEach((img) => {
    if (!img) return;
    if (!user) {
      img.removeAttribute("src");
      img.hidden = true;
      return;
    }
    const safeCustom =
      user.avatar && /^https?:\/\//i.test(user.avatar) ? user.avatar : "";
    img.src = safeCustom || avatarImg;
    img.hidden = false;
  });
}

window.addEventListener("DOMContentLoaded", () => {
  updateShoppingListCount();
  syncShoppingListAvatars();
  renderShoppingList();
});
