from langchain_core.tools import BaseTool
import requests
from bs4 import BeautifulSoup

class ScraperTool(BaseTool):
    name: str = "Web Scraper Tool"
    description: str = "A tool to scrape text content from a website."

    def _run(self, url: str) -> str:
        try:
            response = requests.get(url)
            response.raise_for_status()
            soup = BeautifulSoup(response.text, 'html.parser')
            return soup.get_text()
        except requests.exceptions.HTTPError as e:
            return f"Error: HTTP Error: {e.response.status_code} for url: {url}"
        except requests.exceptions.RequestException as e:
            return f"Error: Request failed: {e}"
