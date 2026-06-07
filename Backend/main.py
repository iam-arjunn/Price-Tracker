from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from product_manager import load_products
from scraper import scrape_website
from product_manager import add_product
from update_prices import update_all_prices


app = FastAPI(
    title="Price Tracker API"
)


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

    return {
        "count": len(products),
        "products": products
    }


@app.post("/products")
def create_product(
    url: str,
    nickname: str
):

    product = scrape_website(url)

    if not product:

        return {
            "success": False,
            "message": "Unable to scrape product"
        }

    saved_product = add_product(
        nickname=nickname,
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