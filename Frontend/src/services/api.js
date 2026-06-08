import { MOCK_PRODUCTS, getProductById } from '../data/mockData'

const delay = (ms) => new Promise((res) => setTimeout(res, ms))

export async function fetchProducts() {
  await delay(300)
  return [...MOCK_PRODUCTS]
}

export async function fetchProductById(id) {
  await delay(200)
  return getProductById(id)
}

export async function addProduct(nickname, url) {
  await delay(400)
  const id = String(Date.now())
  return {
    id,
    nickname,
    name: nickname,
    url,
    imageUrl: `https://placehold.co/400x300/1e293b/3b82f6?text=${encodeURIComponent(nickname)}`,
    currentPrice: 0,
    priceHistory: [],
  }
}
