from langchain_core.tools import BaseTool
import requests
import pdfplumber

class PDFTool(BaseTool):
    name: str = "PDF Processing Tool"
    description: str = "A tool to extract text content from a PDF file."

    def _run(self, url: str) -> str:
        try:
            response = requests.get(url)
            response.raise_for_status()
            with pdfplumber.open(response.content) as pdf:
                return "\n".join([page.extract_text() for page in pdf.pages])
        except requests.exceptions.HTTPError as e:
            return f"Error: HTTP Error: {e.response.status_code} for url: {url}"
        except Exception as e:
            return f"Error: Failed to process PDF: {e}"
