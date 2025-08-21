import os
import requests

api_key = "tm-99357d77-c3a6-4109-9bd0-356af3e37cb6"
base_url = "https://api.tokenmetrics.com"
endpoint = "v1/tokens"
headers = {
    "Authorization": f"Bearer {api_key}"
}
params = {'limit': 1}

print("Testing TokenMetrics API...")
try:
    response = requests.get(f"{base_url}/{endpoint}", headers=headers, params=params)
    response.raise_for_status()
    print("Response:")
    print(response.json())
except requests.exceptions.RequestException as e:
    print(f"Error fetching data from TokenMetrics API: {e}")
