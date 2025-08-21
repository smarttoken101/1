import asyncio
from mcp.client.stdio import create_client

class MCPClient:
    def __init__(self):
        self.client = None

    async def connect(self, server_command):
        self.client = await create_client(server_command)
        return self.client

    async def disconnect(self):
        if self.client:
            await self.client.close()
            self.client = None

    async def call_tool(self, tool_name, **kwargs):
        if not self.client:
            raise Exception("Not connected to any server.")
        
        tool = self.client.tool(tool_name)
        return await tool.call(**kwargs)

async def main():
    mcp_client = MCPClient()
    try:
        await mcp_client.connect('mcp-server-token-metrics')
        print("Connected to token-metrics server.")
        
        result = await mcp_client.call_tool('get_tokens_data', symbol='BTC')
        print("Tool call result:", result)
        
    except Exception as e:
        print(f"An error occurred: {e}")
    finally:
        await mcp_client.disconnect()
        print("Disconnected from token-metrics server.")

if __name__ == "__main__":
    asyncio.run(main())
