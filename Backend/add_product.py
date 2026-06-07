from scraper import scrape_website
from product_manager import add_product


def main():

    print("\n=== Add Product ===\n")

    url = input(
        "Enter Product URL: "
    ).strip()

    nickname = input(
        "Enter Product Nickname: "
    ).strip()

    if not url:
        print(
            "Product URL is required."
        )
        return

    if not nickname:
        print(
            "Product Nickname is required."
        )
        return

    print(
        "\nFetching product details..."
    )

    product = scrape_website(url)

    if not product:
        print(
            "Unable to fetch product."
        )
        return

    saved_product = add_product(
        nickname=nickname,
        product=product
    )

    print(
        "\nProduct Added Successfully!"
    )

    print(
        f"Product ID : "
        f"{saved_product['id']}"
    )

    print(
        f"Nickname   : "
        f"{saved_product['nickname']}"
    )

    print(
        f"Name       : "
        f"{saved_product['name']}"
    )


if __name__ == "__main__":
    main()