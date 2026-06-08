import { useState } from 'react';
import styles from './AddProductModal.module.css';

export default function AddProductModal({ onClose, onSave }) {
    const [nickname, setNickname] = useState('');
    const [url, setUrl] = useState('');
    const [error, setError] = useState({});
    const [saving, setSaving] = useState(false);

    const validate = () => {
        const newError = {};
        if (!nickname.trim()) newError.nickname = 'Nickname is required';
        if (!url.trim()) newError.url = 'URL is required';
        else if (!/^https?:\/\/\S+$/.test(url.trim())) newError.url = 'Invalid URL format';
        return newError;
    }

    const handleSave = async () => {
        const validationError = validate();
        if (Object.keys(validationError).length > 0) {
            setError(validationError);
            return;
        }
        setSaving(true);
        try {
            await onSave({ nickname: nickname.trim(), url: url.trim() });
            onClose();
        } finally {
            setSaving(false);
        }
    }

    const handleBackdrop = (e) => {
        if (e.target === e.currentTarget) onClose();
    }

    return (
        <div className={styles.backdrop} onClick={handleBackdrop}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Add Product</h2>
                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className={styles.body}>
                    <div className={styles.field}>
                        <label className={styles.label}> Product Nickname</label>
                        <input
                            type="text"
                            className={`${styles.input} ${error.nickname ? styles.inputError : ''}`}
                            placeholder="Enter product nickname"
                            value={nickname}
                            onChange={(e) => {
                                setNickname(e.target.value);
                                setError((prev) => ({ ...prev, nickname: '' }));
                            }}
                        />
                        {error.nickname && <span className={styles.errorMsg}>{error.nickname}</span>}
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}> Product URL</label>
                        <input
                            type="url"
                            className={`${styles.input} ${error.url ? styles.inputError : ''}`}
                            placeholder="Enter product URL"
                            value={url}
                            onChange={(e) => {
                                setUrl(e.target.value);
                                setError((prev) => ({ ...prev, url: '' }));
                            }}
                        />
                        {error.url && <span className={styles.errorMsg}>{error.url}</span>}
                    </div>
                </div>

                <div className={styles.footer}>
                    <button className={styles.cancelBtn} onClick={onClose} disabled={saving}>Cancel</button>
                    <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
                        {saving ? <span className={styles.spinner} /> : null}
                        {saving ? 'Saving...' : 'Save Product'}
                    </button>
                </div>
            </div>
        </div>
    );
}
