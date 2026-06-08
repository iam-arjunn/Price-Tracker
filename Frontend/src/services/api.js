const API_URL = "http://127.0.0.1:8000";

export async function fetchProducts() {
  const response = await fetch(
    `${API_URL}/products`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

export async function addProduct(nickname, url) {
  const response = await fetch(
    `${API_URL}/products`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nickname,
        url
      })
    }
  );

  if (!response.ok) {
    throw new Error("Failed to add product");
  }

  return response.json();
}

export async function fetchProductById(id) {

  const response = await fetch(
    `${API_URL}/products/${id}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to load product"
    );
  }

  return response.json();
}