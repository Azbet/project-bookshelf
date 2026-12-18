const BASE_URL = "https://books-backend.p.goit.global";

export async function fetchCategoryList() {
  const response = await fetch(`${BASE_URL}/books/category-list`);
  if (!response.ok) {
    throw new Error(`Kategori listesi alınamadı: ${response.status}`);
  }
  return response.json();
}

export async function fetchTopBooks() {
  const response = await fetch(`${BASE_URL}/books/top-books`);
  if (!response.ok) {
    throw new Error(`Top books alınamadı: ${response.status}`);
  }
  return response.json();
}

export async function fetchBooksByCategory(category) {
  const params = new URLSearchParams({ category });
  const response = await fetch(`${BASE_URL}/books/category?${params}`);
  if (!response.ok) {
    throw new Error(`Kategori kitapları alınamadı: ${response.status}`);
  }
  return response.json();
}

export async function fetchBookById(bookId) {
  const response = await fetch(
    `${BASE_URL}/books/${encodeURIComponent(bookId)}`,
  );
  if (!response.ok) {
    throw new Error(`Kitap detayı alınamadı: ${response.status}`);
  }
  return response.json();
}
