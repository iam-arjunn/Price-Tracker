import { Link } from 'react-router-dom'
import styles from './ProductCard.module.css'

const fmt = (n) =>
  n != null
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(n)
    : '-'

export default function ProductCard({ product }) {
  const {
    id,
    nickname,
    imageUrl,
    currentPrice,
    priceHistory,
    lastUpdated,
  } = product

  const prices = priceHistory?.map((h) => h.price) || []

  const lowest = prices.length
    ? Math.min(...prices)
    : null

  const highest = prices.length
    ? Math.max(...prices)
    : null

  const updated =
    lastUpdated ||
    priceHistory?.[priceHistory.length - 1]?.date ||
    '-'

  const priceDiff =
    prices.length > 1
      ? currentPrice - prices[prices.length - 2]
      : 0

  const trending =
    priceDiff < 0
      ? 'down'
      : priceDiff > 0
      ? 'up'
      : 'flat'

  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={imageUrl}
          alt={nickname}
          className={styles.image}
          loading="lazy"
        />

        <span
          className={`${styles.trendBadge} ${styles[trending]}`}
        >
          {trending === 'down'
            ? '↓'
            : trending === 'up'
            ? '↑'
            : '↔'}
        </span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.nickname}>
          {nickname}
        </h3>

        <div className={styles.priceMain}>
          <span className={styles.currentPrice}>
            {fmt(currentPrice)}
          </span>

          <span
            className={styles.priceDiff}
            data-dir={trending}
          >
            {priceDiff !== 0
              ? `${priceDiff > 0 ? '+' : ''}${fmt(priceDiff)}`
              : 'No change'}
          </span>
        </div>

        <div className={styles.priceRange}>
          <div className={styles.rangeStat}>
            <span className={styles.rangeLabel}>
              Low
            </span>
            <span
              className={styles.rangeValue}
              data-type="low"
            >
              {fmt(lowest)}
            </span>
          </div>

          <div className={styles.rangeDivider} />

          <div className={styles.rangeStat}>
            <span className={styles.rangeLabel}>
              High
            </span>
            <span
              className={styles.rangeValue}
              data-type="high"
            >
              {fmt(highest)}
            </span>
          </div>
        </div>

        <div className={styles.footer}>
          <span className={styles.updated}>
            Updated {updated}
          </span>

          <Link
            to={`/product/${id}`}
            className={styles.detailsBtn}
          >
            View Details

            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}