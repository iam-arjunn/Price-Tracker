from fastapi import FastAPI,  HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from product_manager import load_products
from scraper import scrape_website
from product_manager import add_product, delete_product
from update_prices import update_all_prices
import pandas as pd
import os




app = FastAPI(
    title="Price Tracker API"
)

class ProductCreate(BaseModel):
    nickname: str
    url: str


# React Frontend Access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():

    return {
        "message": "Price Tracker API Running"
    }


@app.get("/products")
def get_products():

    products = load_products()

    enriched_products = []

    for product in products:

        history_file = f"data/history/Product_{product['id']}.csv"

        current_price = None
        lowest_price = None
        highest_price = None
        last_updated = None

        if os.path.exists(history_file):

            df = pd.read_csv(history_file)

            if not df.empty:

                prices = df["price"]

                current_price = float(df.iloc[-1]["price"])
                lowest_price = float(prices.min())
                highest_price = float(prices.max())
                last_updated = df.iloc[-1]["date"]

        enriched_products.append({
            **product,
            "currentPrice": current_price,
            "lowestPrice": lowest_price,
            "highestPrice": highest_price,
            "lastUpdated": last_updated
        })

    return {
        "count": len(enriched_products),
        "products": enriched_products
    }

@app.get("/products/{product_id}")
def get_product(product_id: str):

    products = load_products()

    product = next(
        (
            p
            for p in products
            if p["id"] == product_id
        ),
        None
    )

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    history_file = (
        f"data/history/Product_{product_id}.csv"
    )

    price_history = []

    current_price = None

    if os.path.exists(history_file):

        df = pd.read_csv(history_file)

        price_history = [
            {
                "price": float(row["price"]),
                "date": row["date"]
            }
            for _, row in df.iterrows()
        ]

        if not df.empty:
            current_price = float(
                df.iloc[-1]["price"]
            )

    return {
        **product,
        "currentPrice": current_price,
        "priceHistory": price_history
    }


@app.post("/products")
def create_product(data: ProductCreate):

    products = load_products()

    existing_product = next(
        (
            p
            for p in products
            if p["url"].strip() == data.url.strip()
        ),
        None
    )

    if existing_product:
        raise HTTPException(
            status_code=400,
            detail="This product is already being tracked."
        )

    product = scrape_website(data.url)

    if not product:
        raise HTTPException(
            status_code=400,
            detail="Unable to scrape product"
        )

    saved_product = add_product(
        nickname=data.nickname,
        product=product
    )

    return {
        "success": True,
        "product": saved_product
    }

@app.post("/update-prices")
def update_prices():

    update_all_prices()

    return {
        "success": True,
        "message": "Prices updated successfully"
    }

@app.delete("/products/{product_id}")
def delete_product_api(product_id: str):

    products = load_products()

    product = next(
        (
            p
            for p in products
            if p["id"] == product_id
        ),
        None
    )

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    delete_product(product_id)

    return {
        "success": True,
        "message": "Product deleted successfully"
    }