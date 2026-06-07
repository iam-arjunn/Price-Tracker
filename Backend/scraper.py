import requests
from bs4 import BeautifulSoup


def scrape_website(url):
    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/137.0.0.0 Safari/537.36"
        ),
        "Accept-Language": "en-IN,en;q=0.9"
    }

    try:
        response = requests.get(
            url=url,
            headers=headers,
            timeout=10
        )

        print(f"Status Code: {response.status_code}")

        if response.status_code != 200:
            print("Failed to fetch page")
            return None

        soup = BeautifulSoup(
            response.content,
            "html.parser"
        )

        # Product Name
        title_tag = soup.find(
            "span",
            id="productTitle"
        )

        if not title_tag:
            title_tag = soup.find(
                "meta",
                attrs={"name": "title"}
            )

        product_name = None

        if title_tag:
            if title_tag.name == "meta":
                product_name = title_tag.get(
                    "content",
                    ""
                )
            else:
                product_name = title_tag.get_text(
                    strip=True
                )

        # Price
        price_tag = soup.find(
            "span",
            class_="a-price-whole"
        )

        price = None

        if price_tag:
            price = (
                price_tag
                .get_text(strip=True)
                .replace(",", "")
            )

        # Image URL
        image_tag = soup.find(
            "img",
            id="landingImage"
        )

        if not image_tag:
            image_tag = soup.find(
                "img",
                class_="media-block-image-tag"
            )

        image_url = (
            image_tag.get("src")
            if image_tag
            else None
        )

        product = {
            "name": product_name,
            "price": price,
            "image_url": image_url,
            "url": url
        }

        return product

    except Exception as e:
        print(f"Error: {e}")
        return None


if __name__ == "__main__":

    product_url = input(
        "Enter Product URL: "
    ).strip()

    product = scrape_website(
        product_url
    )

    if product:
        print("\nProduct Details:")
        print(product)
    else:
        print(
            "\nUnable to fetch product details."
        )