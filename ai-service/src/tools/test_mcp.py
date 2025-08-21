import asyncio
from mcp.client.session_group import ClientSessionGroup

async def main():
    # Initialize the SDK
    sdk = ClientSessionGroup()

    # Discover available MCP servers
    servers = await sdk.discover()
    print("Discovered servers:", servers)

    # Find the token-metrics server
    token_metrics_server = next((s for s in servers if s.name == 'token-metrics'), None)

    if not token_metrics_server:
        print("Token Metrics server not found.")
        return

    try:
        # Connect to the server
        await sdk.connect(token_metrics_server.name)
        print(f"Connected to {token_metrics_server.name}")

        # Get the server instance
        server = sdk.server(token_metrics_server.name)

        # Call a tool, for example, get_tokens_data for Bitcoin
        args = {"symbol": "BTC"}
        result = await server.tool("get_tokens_data").call(**args)
        print("Tool call result:", result)

    except Exception as e:
        print(f"An error occurred: {e}")
    finally:
        # Disconnect from the server
        if token_metrics_server.name in sdk.get_connected_servers():
            await sdk.disconnect(token_metrics_server.name)
            print(f"Disconnected from {token_metrics_server.name}")

if __name__ == "__main__":
    asyncio.run(main())
