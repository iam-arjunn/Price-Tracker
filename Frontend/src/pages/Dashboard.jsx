import { useState, useEffect, useMemo } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import StatsCard from "../components/StatsCard";
import AddProductModal from "../components/AddProductModal";
import { fetchProducts, addProduct } from "../services/api";
import styles from "./Dashboard.module.css";

const fmt = (n) =>
  n != null
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(n)
    : "--";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingProduct, setAddingProduct] = useState(false);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts();

        setProducts(data.products || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          p.nickname.toLowerCase().includes(search.toLowerCase()) ||
          p.name?.toLowerCase().includes(search.toLowerCase()),
      ),
    [products, search],
  );

  const stats = useMemo(() => {
    if (!products.length) {
      return {
        total: 0,
        lowest: null,
        highest: null,
        updated: "--",
      };
    }

    const allCurrentPrices = products
      .map((p) => p.currentPrice)
      .filter(Boolean);

    const allHistoryDates = products
      .map((p) => p.lastUpdated)
      .filter(Boolean)
      .sort()
      .reverse();

    return {
      total: products.length,
      lowest: allCurrentPrices.length ? Math.min(...allCurrentPrices) : null,
      highest: allCurrentPrices.length ? Math.max(...allCurrentPrices) : null,
      updated: allHistoryDates[0] || "--",
    };
  }, [products]);

  const handleAddProduct = async (productData) => {
    try {
      setAddingProduct(true);

      await addProduct(productData);

      const data = await fetchProducts();

      setProducts(data.products || []);
      setShowModal(false);
    } catch (error) {
      console.error(error);
      alert("Failed to add product");
    } finally {
      setAddingProduct(false);
    }
  };

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.container}>
          {/* Page header */}
          <div className={styles.pageHeader}>
            <div>
              <h1 className={styles.pageTitle}>Tracked Products</h1>

              <p className={styles.pageSubtitle}>
                Monitor prices across your wishlist
              </p>
            </div>

            <button
              className={styles.addBtn}
              onClick={() => setShowModal(true)}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Product
            </button>
          </div>

          {/* Stats row */}
          <div className={styles.statsGrid}>
            <StatsCard
              label="Total Products"
              value={stats.total}
              color="blue"
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 2l3 6v14a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6l-3-4z" />
                </svg>
              }
            />

            <StatsCard
              label="Lowest Tracked"
              value={fmt(stats.lowest)}
              color="green"
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--success)"
                  strokeWidth="2"
                >
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              }
            />

            <StatsCard
              label="Highest Tracked"
              value={fmt(stats.highest)}
              color="red"
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--danger)"
                  strokeWidth="2"
                >
                  <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                  <polyline points="17 18 23 18 23 12" />
                </svg>
              }
            />

            <StatsCard
              label="Last Updated"
              value={stats.updated}
              color="amber"
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--warning)"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              }
            />
          </div>

          {/* Search */}
          <div className={styles.toolbar}>
            <div className={styles.searchWrap}>
              <svg
                className={styles.searchIcon}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>

              <input
                className={styles.searchInput}
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button
                  className={styles.clearSearch}
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>

            <span className={styles.resultCount}>
              {filtered.length} product
              {filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* Grid */}
          {loading ? (
            <div className={styles.loading}>
              <div className={styles.loadingSpinner} />
              <span>Loading products...</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.empty}>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>

              <p>No products found</p>

              {search && (
                <button
                  className={styles.clearBtn}
                  onClick={() => setSearch("")}
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div className={styles.grid}>
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>

      {showModal && (
        <AddProductModal
          onClose={() => setShowModal(false)}
          onSave={handleAddProduct}
          loading={addingProduct}
        />
      )}
    </div>
  );
}
