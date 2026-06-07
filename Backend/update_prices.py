import csv
from pathlib import Path
from datetime import datetime

from scraper import scrape_website
from product_manager import load_products


DATA_DIR = Path("data")
HISTORY_DIR = DATA_DIR / "history"


def get_next_record_id(csv_file):

    try:
        with open(csv_file, "r", newline="") as file:

            rows = list(csv.reader(file))

            if len(rows) <= 1:
                return 1

            last_row = rows[-1]

            return int(last_row[0]) + 1

    except FileNotFoundError:
        return 1


def append_price(
    product_id,
    price
):

    csv_file = (
        HISTORY_DIR /
        f"Product_{product_id}.csv"
    )

    record_id = (
        get_next_record_id(
            csv_file
        )
    )

    today = (
        datetime.now()
        .strftime("%Y-%m-%d")
    )

    with open(
        csv_file,
        "a",
        newline=""
    ) as file:

        writer = csv.writer(file)

        writer.writerow(
            [
                record_id,
                price,
                today
            ]
        )


def update_all_prices():

    products = load_products()

    if not products:
        print(
            "No products found."
        )
        return

    print(
        f"\nUpdating "
        f"{len(products)} products...\n"
    )

    for product in products:

        try:

            print(
                f"Checking "
                f"{product['nickname']}..."
            )

            scraped_product = (
                scrape_website(
                    product["url"]
                )
            )

            if not scraped_product:
                print(
                    "Failed to scrape."
                )
                continue

            latest_price = (
                scraped_product["price"]
            )

            append_price(
                product["id"],
                latest_price
            )

            print(
                f"Price Saved: "
                f"{latest_price}"
            )

        except Exception as e:

            print(
                f"Error updating "
                f"{product['id']}: {e}"
            )

    print(
        "\nPrice update completed."
    )


if __name__ == "__main__":
    update_all_prices()