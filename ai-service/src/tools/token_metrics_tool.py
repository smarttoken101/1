import asyncio
from mcp.client.session_group import ClientSessionGroup
from crewai_tools import BaseTool
from typing import Any, Optional

class TokenMetricsTool(BaseTool):
    name: str = "TokenMetricsTool"
    description: str = "A tool to fetch token metrics data from the TokenMetrics MCP server."
    
    def _run(self, endpoint: str, params: Optional[dict] = None) -> Any:
        """
        Fetches data from the TokenMetrics MCP server.
        
        Args:
            endpoint (str): The API endpoint to map to an MCP tool (e.g., 'v1/tokens').
            params (dict, optional): A dictionary of query parameters. Defaults to None.
            
        Returns:
            str: The JSON response from the MCP server as a string.
        """
        return asyncio.run(self._arun(endpoint, params))

    async def _arun(self, endpoint: str, params: Optional[dict] = None) -> Any:
        """
        Fetches data from the TokenMetrics MCP server asynchronously.
        
        Args:
            endpoint (str): The API endpoint to map to an MCP tool (e.g., 'v1/tokens').
            params (dict, optional): A dictionary of query parameters for the MCP tool. Defaults to None.
            
        Returns:
            str: The JSON response from the MCP server as a string.
        """
        sdk = ClientSessionGroup()
        servers = await sdk.discover()
        token_metrics_server = next((s for s in servers if s.name == 'token-metrics'), None)

        if not token_metrics_server:
            return "Error: Token Metrics server not found."

        try:
            await sdk.connect(token_metrics_server.name)
            server = sdk.server(token_metrics_server.name)
            
            # Map endpoint to tool name
            tool_name = self._map_endpoint_to_tool(endpoint)
            if not tool_name:
                return f"Error: Endpoint '{endpoint}' is not supported by the TokenMetricsTool."

            result = await server.tool(tool_name).call(**params)
            return result
        except Exception as e:
            return f"An error occurred: {e}"
        finally:
            if token_metrics_server.name in sdk.get_connected_servers():
                await sdk.disconnect(token_metrics_server.name)

    def _map_endpoint_to_tool(self, endpoint: str) -> Optional[str]:
        if endpoint == "v1/tokens":
            return "get_tokens_data"
        # Add other endpoint mappings here
        return None