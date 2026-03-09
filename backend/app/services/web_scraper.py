from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
import time


def scrape_website(url: str):

    options = Options()
    options.binary_location = "/usr/bin/chromium"

    options.add_argument("--headless")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--disable-gpu")

    driver = webdriver.Chrome(
        service=Service("/usr/bin/chromedriver"),
        options=options
    )

    try:
        driver.get(url)

        # wait for page to load
        time.sleep(3)

        text = driver.find_element(By.TAG_NAME, "body").text

        return text

    except Exception as e:
        return f"Error scraping website: {str(e)}"

    finally:
        driver.quit()