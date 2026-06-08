import { useState, useEffect, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import PriceChart from "../components/PriceChart";
import ExportButtons from "../components/ExportButtons";
import { fetchProductById } from "../services/api";
import { computeStats } from "../data/mockData";
import styles from "./ProductDetails.module.css";
import { deleteProduct } from "../services/api";
import DeleteConfirmModal from "../components/DeleteConfirmModal";

const fmt = (n) =>
  n !== null
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(n)
    : "-";

const PAGE_SIZE = 10;

export default function ProductDetails() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tableSearch, setTableSearch] = useState("");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchProductById(productId).then((p) => {
      setProduct(p);
      setLoading(false);
    });
  }, [productId]);

  const stats = useMemo(() => {
    if (!product) return { min: 0, max: 0, avg: 0 };
    return computeStats(product.priceHistory);
  }, [product]);

  const lastUpdated =
    product?.priceHistory?.[product.priceHistory.length - 1]?.date || "-";

  const tableRows = useMemo(() => {
    if (!product?.priceHistory) return [];
    let rows = product.priceHistory.map((h, i) => ({
      id: i + 1,
      price: h.price,
      date: h.date,
    }));

    if (tableSearch) {
      const q = tableSearch.toLowerCase();
      rows = rows.filter(
        (r) => r.date.includes(q) || String(r.price).includes(q),
      );
    }

    rows.sort((a, b) => {
      const aVal = sortKey === "price" ? a.price : a.date;
      const bVal = sortKey === "price" ? b.price : b.date;
      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return rows;
  }, [product, tableSearch, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(tableRows.length / PAGE_SIZE));
  const paginated = tableRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  };

  const handleDelete = async () => {
  try {
    setDeleting(true);

    await deleteProduct(product.id);

    navigate("/dashboard");

  } catch (error) {
    alert(error.message);
  } finally {
    setDeleting(false);
  }
};

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <span className={styles.sortNeutral}>↕</span>;
    return (
      <span className={styles.sortActive}>{sortDir === "asc" ? "↑" : "↓"}</span>
    );
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <Navbar />
        <div className={styles.loadingState}>
          <div className={styles.loadingSpinner} />
          <span>Loading product...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.page}>
        <Navbar />
        <div className={styles.notFound}>
          <h2>Product not found</h2>
          <Link to="/dashboard" className={styles.backLink}>
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          {/* Header */}
          <div className={styles.pageHeader}>
            <Link to="/dashboard" className={styles.backBtn}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Back
            </Link>
            <div className={styles.headerInfo}>
              <h1 className={styles.productTitle}>{product.nickname}</h1>
              <span className={styles.lastUpdated}>
                Last updated {lastUpdated}
              </span>
            </div>
          </div>

          {/* Product info card */}
          <div className={styles.infoCard}>
            <div className={styles.productImage}>
              <img src={product.image_url} alt={product.nickname} />
            </div>
            <div className={styles.productMeta}>
              <h2 className={styles.productName}>{product.name}</h2>
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.productUrl}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                {product.url}
              </a>
              <div className={styles.currentPriceWrap}>
                <span className={styles.currentPriceLabel}>Current Price</span>
                <span className={styles.currentPriceValue}>
                  {fmt(product.currentPrice)}
                </span>
              </div>
            </div>
          </div>

          {/* Analytics stats */}
          <div className={styles.analyticsGrid}>
            <StatsCard
              label="Current Price"
              value={fmt(product.currentPrice)}
              color="blue"
            />
            <StatsCard
              label="Lowest Price"
              value={fmt(stats.min)}
              color="green"
            />
            <StatsCard
              label="Highest Price"
              value={fmt(stats.max)}
              color="red"
            />
            <StatsCard
              label="Average Price"
              value={fmt(stats.avg)}
              color="amber"
            />
            <StatsCard
              label="Total Records"
              value={product.priceHistory?.length || 0}
              color="blue"
            />
          </div>

          {/* Chart */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Price Trend</h2>
              <span className={styles.sectionMeta}>
                {product.priceHistory?.length || 0} data points
              </span>
            </div>
            <div className={styles.chartCard}>
              <PriceChart
                data={product.priceHistory}
                currentPrice={product.currentPrice}
              />
            </div>
          </section>

          {/* History table */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Price History</h2>
              <div className={styles.tableSearch}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  placeholder="Filter records..."
                  value={tableSearch}
                  onChange={(e) => {
                    setTableSearch(e.target.value);
                    setPage(1);
                  }}
                  className={styles.tableSearchInput}
                />
              </div>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>#</th>
                    <th
                      className={`${styles.th} ${styles.sortable}`}
                      onClick={() => toggleSort("price")}
                    >
                      Price <SortIcon col="price" />
                    </th>
                    <th
                      className={`${styles.th} ${styles.sortable}`}
                      onClick={() => toggleSort("date")}
                    >
                      Date <SortIcon col="date" />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={3} className={styles.emptyRow}>
                        No records found
                      </td>
                    </tr>
                  ) : (
                    paginated.map((row) => (
                      <tr key={row.id} className={styles.tr}>
                        <td className={styles.td}>{row.id}</td>
                        <td className={styles.td}>
                          <span className={styles.priceCell}>
                            {fmt(row.price)}
                          </span>
                        </td>
                        <td className={styles.td}>{row.date}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className={styles.pagination}>
                <button
                  className={styles.pageBtn}
                  onClick={() => setPage(1)}
                  disabled={page === 1}
                >
                  «
                </button>
                <button
                  className={styles.pageBtn}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  ‹
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let p = page - 2 + i;
                  if (p < 1) p = i + 1;
                  if (p > totalPages) p = totalPages - (4 - i);
                  return p;
                })
                  .filter((p) => p >= 1 && p <= totalPages)
                  .map((p) => (
                    <button
                      key={p}
                      className={`${styles.pageBtn} ${p === page ? styles.pageBtnActive : ""}`}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  ))}
                <button
                  className={styles.pageBtn}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  ›
                </button>
                <button
                  className={styles.pageBtn}
                  onClick={() => setPage(totalPages)}
                  disabled={page === totalPages}
                >
                  »
                </button>
                <span className={styles.pageInfo}>
                  {(page - 1) * PAGE_SIZE + 1}-
                  {Math.min(page * PAGE_SIZE, tableRows.length)} of{" "}
                  {tableRows.length}
                </span>
              </div>
            )}
          </section>

          {/* Export */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Export</h2>
            </div>
            <div className={styles.actions}>
              <ExportButtons product={product} stats={stats} />

              <button
                className={styles.deleteBtn}
                onClick={() => setShowDeleteModal(true)}
              >
                Delete Product
              </button>
            </div>
          </section>
        </div>
            </main>

      {showDeleteModal && (
        <DeleteConfirmModal
          productName={product.nickname}
          loading={deleting}
          onCancel={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}