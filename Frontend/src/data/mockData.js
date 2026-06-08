function generatePriceHistory(basePrice, months = 6) {
  const history = []
  const now = new Date()
  const totalPoints = months * 5

  for (let i = totalPoints; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i * 6)
    const fluctuation = (Math.random() - 0.48) * 0.06
    const trend = i > totalPoints / 2 ? 0.002 : -0.001
    basePrice = Math.max(basePrice * (1 + fluctuation + trend), basePrice * 0.7)
    history.push({
      date: date.toISOString().split('T')[0],
      price: parseFloat(basePrice.toFixed(2)),
    })
  }
  return history
}

export const MOCK_PRODUCTS = [
  {
    id: '1',
    nickname: 'MacBook Pro 14"',
    name: 'Apple MacBook Pro 14-inch M3 Pro',
    url: 'https://www.amazon.com/dp/B0CM5JV268',
    imageUrl: 'https://placehold.co/400x300/1e293b/3b82f6?text=MacBook+Pro',
    currentPrice: 1799.99,
    priceHistory: generatePriceHistory(1899.99),
  }
]

export function getProductById(id) {
  return MOCK_PRODUCTS.find((p) => p.id === id) || null
}

export function computeStats(priceHistory) {
  if (!priceHistory || priceHistory.length === 0) return { min: 0, max: 0, avg: 0 }
  const prices = priceHistory.map((h) => h.price)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const avg = prices.reduce((a, b) => a + b, 0) / prices.length
  return { min, max, avg: parseFloat(avg.toFixed(2)) }
}
