import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

// Create the MCP server instance
const server = new McpServer({
  name: 'my-mcp-server',
  version: '1.0.0',
})

// Register a simple tool called "add"
server.tool(
  'add',
  'Add two numbers together', // description (optional)
  {
    a: z.number().describe('First number'),
    b: z.number().describe('Second number'),
  },
  async ({ a, b }) => {
    const result = a + b
    // Return the result as text content
    return {
      content: [{ type: 'text', text: `Result: ${result}` }],
    }
  },
)

// Start the server using stdio transport
async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error('MCP server running on stdio') // logs go to stderr, not interfering with MCP messages
}

main().catch((error) => {
  console.error('Fatal error:', error)
  process.exit(1)
})
