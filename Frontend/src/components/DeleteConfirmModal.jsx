import styles from "./DeleteConfirmModal.module.css";

export default function DeleteConfirmModal({
  productName,
  onConfirm,
  onCancel,
  loading,
}) {
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>Delete Product</h2>
        </div>

        <div className={styles.body}>
          <p>
            Are you sure you want to delete
            <strong> {productName}</strong>?
          </p>

          <p className={styles.warning}>
            This action cannot be undone.
          </p>
        </div>

        <div className={styles.footer}>
          <button
            className={styles.cancelBtn}
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            className={styles.deleteBtn}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}