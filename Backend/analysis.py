import pandas as pd
import matplotlib.pyplot as plt
from pathlib import Path


DATA_DIR = Path("data")
HISTORY_DIR = DATA_DIR / "history"


def analyze_product(product_id):

    csv_file = (
        HISTORY_DIR /
        f"Product_{product_id}.csv"
    )

    if not csv_file.exists():
        print(
            f"File not found: "
            f"{csv_file}"
        )
        return

    # Read CSV
    df = pd.read_csv(csv_file)

    # Data Cleaning
    df["price"] = pd.to_numeric(
        df["price"],
        errors="coerce"
    )

    df["date"] = pd.to_datetime(
        df["date"]
    )

    df.dropna(inplace=True)

    if df.empty:
        print("No valid data found.")
        return

    # Statistics
    current_price = (
        df["price"].iloc[-1]
    )

    lowest_price = (
        df["price"].min()
    )

    highest_price = (
        df["price"].max()
    )

    average_price = round(
        df["price"].mean(),
        2
    )

    print("\n=== Product Analysis ===\n")

    print(
        f"Current Price : "
        f"₹{current_price}"
    )

    print(
        f"Lowest Price  : "
        f"₹{lowest_price}"
    )

    print(
        f"Highest Price : "
        f"₹{highest_price}"
    )

    print(
        f"Average Price : "
        f"₹{average_price}"
    )

    # Chart
    plt.figure(figsize=(10, 5))

    plt.plot(
        df["date"],
        df["price"],
        marker="o"
    )

    plt.title(
        f"Price Trend - {product_id}"
    )

    plt.xlabel("Date")
    plt.ylabel("Price (₹)")

    plt.grid(True)

    plt.tight_layout()

    chart_file = (
        HISTORY_DIR /
        f"{product_id}_trend.png"
    )

    plt.savefig(chart_file)

    plt.show()

    print(
        f"\nChart saved to:"
    )

    print(chart_file)


if __name__ == "__main__":

    product_id = input(
        "Enter Product ID: "
    ).strip()

    analyze_product(
        product_id
    )