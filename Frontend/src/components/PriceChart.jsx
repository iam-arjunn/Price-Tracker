import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import styles from './PriceChart.module.css'

const fmt = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipDate}>{label}</p>
      <p className={styles.tooltipPrice}>
        {fmt(payload[0].value)}
      </p>
    </div>
  )
}

export default function PriceChart({ data, currentPrice }) {
  if (!data || data.length === 0) {
    return (
      <div className={styles.empty}>
        No price history available
      </div>
    )
  }

  const prices = data.map((d) => d.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)

  const padding = (maxPrice - minPrice) * 0.1 || 10

  const yMin = Math.floor(minPrice - padding)
  const yMax = Math.ceil(maxPrice + padding)

  const thinned =
    data.length > 30
      ? data.filter(
          (_, i) =>
            i % Math.ceil(data.length / 30) === 0 ||
            i === data.length - 1
        )
      : data

  return (
    <div
      className={styles.chartWrap}
      id="price-chart"
    >
      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <LineChart
          data={thinned}
          margin={{
            top: 8,
            right: 16,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient
              id="lineGradient"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop
                offset="0%"
                stopColor="#3b82f6"
              />
              <stop
                offset="100%"
                stopColor="#06b6d4"
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.05)"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            tick={{
              fill: '#64748b',
              fontSize: 11,
            }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => {
              const d = new Date(v)
              return `${d.toLocaleString('en', {
                month: 'short',
              })} ${d.getDate()}`
            }}
            interval="preserveStartEnd"
          />

          <YAxis
            domain={[yMin, yMax]}
            tick={{
              fill: '#64748b',
              fontSize: 11,
            }}
            tickLine={false}
            axisLine={false}
            tickFormatter={fmt}
            width={72}
          />

          <Tooltip
            content={<CustomTooltip />}
          />

          {currentPrice && (
            <ReferenceLine
              y={currentPrice}
              stroke="rgba(59,130,246,0.4)"
              strokeDasharray="4 4"
              label={{
                value: 'Current',
                fill: '#64748b',
                fontSize: 10,
                position: 'insideTopRight',
              }}
            />
          )}

          <Line
            type="monotone"
            dataKey="price"
            stroke="url(#lineGradient)"
            strokeWidth={2}
            dot={false}
            activeDot={{
              r: 5,
              fill: '#3b82f6',
              strokeWidth: 0,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}