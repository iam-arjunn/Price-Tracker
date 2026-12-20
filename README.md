![Status](https://img.shields.io/badge/Status-Completed-brightgreen) ![Category](https://img.shields.io/badge/Category-Project-blue)
# Price Tracker

A full-stack web application built to monitor product prices over time. Users can add products using product URLs, track historical price changes, visualize trends, and export product data for analysis.

> **Current Release (`v1.0.0`):** This represents the first complete version of the application using file-based storage (`JSON` + `CSV`) before the planned migration to a SQLite database-driven architecture.

---

## Screenshots

### Login Page
<img width="1918" height="880" alt="Login Page 1" src="https://github.com/user-attachments/assets/1016f4a6-f2be-43ee-b0ca-b98960e2c9d8" />
<img width="1919" height="899" alt="Login Page 2" src="https://github.com/user-attachments/assets/442a5902-67ef-49dc-9670-620b8fb7d155" />
<img width="1919" height="895" alt="Login Page 3" src="https://github.com/user-attachments/assets/93760fa0-28e3-4e58-a5a0-4eb2c22ab81a" />

### Dashboard
<img width="1501" height="907" alt="Dashboard" src="https://github.com/user-attachments/assets/c1e5f6ad-d667-4bfc-a111-4b5c92244b1b" />

### Add Product Modal
<img width="1919" height="892" alt="Add Product Modal 1" src="https://github.com/user-attachments/assets/81700a76-acd9-4390-a955-94d983cea2c7" />
<img width="1919" height="899" alt="Add Product Modal 2" src="https://github.com/user-attachments/assets/8904f924-1121-4a37-ac82-b5b8fa3d014a" />

### Product Details Page
<img width="905" height="791" alt="Product Details Page" src="https://github.com/user-attachments/assets/21853d2e-39be-4323-b63c-1cf1fb08b48f" />

---

## Key Features

### Authentication (Demo)
- Single hardcoded user with username/password validation
- Protected dashboard routes and frontend session persistence

```text
Username: Arjun
Password: Ares2009@007
```

> **Note:** This authentication mechanism is intentionally simplified for demonstration purposes and is not suitable for production environments.

### Product Tracking & Validation
- Add products using a **product nickname** and **product URL**
- Automatically scrapes product title, price, and image URL
- Stores metadata (Product ID, Nickname, Product Name, URL, Image URL, Creation Date) and creates a dedicated price history CSV
- Prevents duplicate tracking by checking existing URLs and displaying user-friendly errors (e.g., `"This product is already being tracked."`)

### Dashboard
- Responsive card layout displaying product image, nickname, current/lowest/highest price, last updated date, and link to details
- Search filtering by **nickname** or **product name**
- Summary statistics: **Total Products**, **Lowest Tracked Price**, **Highest Tracked Price**, and **Last Updated Date**

### Product Details & Analytics
- Full product metadata and current price overview
- Calculated analytics: **Current Price**, **Lowest Price**, **Highest Price**, **Average Price**, and **Total Records**
- Interactive **Price Trend Chart** to visualize increases, decreases, and stability
- **Price History Table** (`Record ID`, `Price`, `Date`) with search, sorting, and pagination

### Export, Deletion & UX
- **Export Functionality:** Export product info, analytics, and price history to **PDF** or **Excel**
- **Safe Product Deletion:** Removes the product and its associated CSV history file after explicit confirmation via modal
- **Loading States:** Indicators for initial app load, product creation, scraping, and deletion

---

## Project Structure

```text
Price-Tracker/
├── Backend/
│   ├── data/
│   │   ├── products.json        # Product metadata store
│   │   └── history/             # Per-product CSV price history files
│   ├── add_product.py           # CLI/helper to add a product
│   ├── analysis.py              # Price statistics & analysis logic
│   ├── main.py                  # FastAPI entry point & routes
│   ├── product_manager.py       # CRUD & JSON/CSV management
│   ├── scraper.py               # Requests + BeautifulSoup scraper
│   └── update_prices.py         # Batch price refresh logic
├── Frontend/
│   ├── src/
│   │   ├── assets/              # Static assets (logo.svg)
│   │   ├── components/          # UI components & CSS Modules
│   │   │   ├── AddProductModal.jsx
│   │   │   ├── DeleteConfirmModal.jsx
│   │   │   ├── ExportButtons.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PriceChart.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── StatsCard.jsx
│   │   ├── data/                # mockData.js
│   │   ├── hooks/               # useAuth.jsx
│   │   ├── pages/               # Dashboard, Login, ProductDetails
│   │   ├── services/            # api.js (backend client)
│   │   ├── styles/              # global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── requirements.txt             # Python dependencies
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, React Router, CSS Modules |
| **Backend** | FastAPI, Uvicorn, Pydantic |
| **Scraping** | Requests, BeautifulSoup |
| **Data Processing** | Pandas, NumPy |
| **Storage (v1.0.0)** | File-based (`data/products.json` & `data/history/Product_PTXX.csv`) |

---

## Storage Architecture (Current)

- **Product Metadata (`Backend/data/products.json`):** Stores Product IDs, nicknames, product names, URLs, image URLs, and creation dates.
- **Price History (`Backend/data/history/`):** Each product maintains a dedicated CSV file (e.g., `Product_PT01.csv`, `Product_PT02.csv`) with the following columns:

```text
record_id,price,date
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check endpoint |
| `GET` | `/products` | Returns all tracked products |
| `GET` | `/products/{product_id}` | Returns a specific product and its price history |
| `POST` | `/products` | Validates URL, checks duplicates, scrapes & creates a product |
| `DELETE` | `/products/{product_id}` | Deletes a product and its associated CSV history |
| `POST` | `/update-prices` | Triggers a price refresh for all tracked products |

---

## Installation & Local Setup

### 1. Backend
From the project root (where `requirements.txt` is located):

```bash
pip install -r requirements.txt
cd Backend
uvicorn main:app --reload
```

### 2. Frontend
In a separate terminal:

```bash
cd Frontend
npm install
npm run dev
```

---

## Known Limitations

- **Authentication:** Hardcoded demo credentials only; no backend session/JWT security yet.
- **Storage:** Uses local JSON and CSV files, which are suited for learning and local usage rather than large-scale deployment.
- **Single-User Design:** Multi-user accounts and isolated collections are not yet implemented.
- **Scraping Reliability:** Depends on target website HTML structure; site redesigns may require scraper updates.

---

## Future Roadmap (`v1.1.0`)

- **Database Migration:** Replace `products.json` and `history/*.csv` with **SQLite** for better scalability, faster queries, and easier deployment.
- **Secure Authentication:** Implement backend authentication with hashed passwords, JWT support, and user management.
- **Scheduled Price Updates:** Automatic periodic background price checks.
- **Product Categories:** Group and filter tracked products by category.
- **Multi-User Accounts:** Support personal product collections for multiple users.
