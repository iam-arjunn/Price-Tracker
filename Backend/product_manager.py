import json
import csv
from pathlib import Path
from datetime import datetime


# Paths
DATA_DIR = Path("data")
HISTORY_DIR = DATA_DIR / "history"

PRODUCTS_FILE = DATA_DIR / "products.json"


def create_folders():
    DATA_DIR.mkdir(exist_ok=True)
    HISTORY_DIR.mkdir(exist_ok=True)

    if not PRODUCTS_FILE.exists():
        with open(PRODUCTS_FILE, "w") as file:
            json.dump([], file, indent=4)


def load_products():
    create_folders()

    with open(PRODUCTS_FILE, "r") as file:
        return json.load(file)


def save_products(products):
    with open(PRODUCTS_FILE, "w") as file:
        json.dump(
            products,
            file,
            indent=4
        )


def generate_product_id():

    products = load_products()

    if not products:
        return "PT01"

    max_id = max(
        int(product["id"][2:])
        for product in products
    )

    return f"PT{max_id + 1:02d}"

def create_product_csv(
    product_id,
    initial_price
):

    csv_file = (
        HISTORY_DIR /
        f"Product_{product_id}.csv"
    )

    today = (
        datetime.now()
        .strftime("%Y-%m-%d")
    )

    with open(
        csv_file,
        "w",
        newline=""
    ) as file:

        writer = csv.writer(file)

        writer.writerow(
            [
                "record_id",
                "price",
                "date"
            ]
        )

        writer.writerow(
            [
                1,
                initial_price,
                today
            ]
        )


def add_product(
    nickname,
    product
):

    products = load_products()

    product_id = (
        generate_product_id()
    )

    product_data = {
        "id": product_id,
        "nickname": nickname,
        "name": product["name"],
        "url": product["url"],
        "image_url": product["image_url"],
        "created_at": (
            datetime.now()
            .strftime("%Y-%m-%d")
        )
    }

    products.append(
        product_data
    )

    save_products(products)

    create_product_csv(
        product_id,
        product["price"]
    )

    return product_data


def delete_product(product_id):

    products = load_products()

    product_exists = any(
        p["id"] == product_id
        for p in products
    )

    if not product_exists:
        return False

    updated_products = [
        p
        for p in products
        if p["id"] != product_id
    ]

    save_products(updated_products)

    history_file = (
        HISTORY_DIR /
        f"Product_{product_id}.csv"
    )

    if history_file.exists():
        history_file.unlink()

    return True