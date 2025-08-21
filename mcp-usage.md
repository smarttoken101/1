# MCP Context7 Usage Guidelines

## When to Use Context7 MCP

Use Context7 MCP to get up-to-date documentation for:

### Python AI Service Dependencies
- **CrewAI Framework**: `/crewai/crewai` - Latest CrewAI documentation and examples
- **FastAPI**: `/tiangolo/fastapi` - Current FastAPI features and best practices
- **LangChain**: `/langchain-ai/langchain` - Latest LangChain integrations
- **Pydantic**: `/pydantic/pydantic` - Current Pydantic v2 features
- **SQLAlchemy**: `/sqlalchemy/sqlalchemy` - Latest ORM patterns
- **Transformers**: `/huggingface/transformers` - Current Hugging Face models

### Node.js Backend Dependencies
- **Express.js**: `/expressjs/express` - Latest Express patterns
- **Knex.js**: `/knex/knex` - Current database migration patterns
- **Bull Queue**: `/OptimalBits/bull` - Latest job queue patterns
- **Clerk**: `/clerk/javascript` - Current authentication patterns

### React Native Mobile Dependencies
- **Expo**: `/expo/expo` - Latest Expo SDK features
- **React Navigation**: `/react-navigation/react-navigation` - Current navigation patterns
- **React Query**: `/tanstack/query` - Latest data fetching patterns
- **Clerk Expo**: `/clerk/javascript` - Mobile authentication patterns

### AI and ML Libraries
- **Google Gemini**: Search for latest Gemini API documentation
- **Hugging Face**: `/huggingface/transformers` - Current model implementations
- **LangChain Google**: `/langchain-ai/langchain-google` - Latest Google integrations

## Usage Pattern

When implementing features that require current documentation:

1. **Before Implementation**: Use Context7 MCP to get latest patterns
2. **During Development**: Reference current API changes and deprecations  
3. **For Troubleshooting**: Get up-to-date error handling patterns

## Example Usage Commands

```bash
# Get latest CrewAI documentation
mcp_Context7_resolve_library_id: "crewai"
mcp_Context7_get_library_docs: "/crewai/crewai" topic: "agents and crews"

# Get current FastAPI patterns
mcp_Context7_resolve_library_id: "fastapi" 
mcp_Context7_get_library_docs: "/tiangolo/fastapi" topic: "async endpoints"

# Get latest Expo features
mcp_Context7_resolve_library_id: "expo"
mcp_Context7_get_library_docs: "/expo/expo" topic: "navigation and authentication"
```

## Integration Points

### Task Implementation
- Use Context7 MCP before starting any task that involves external libraries
- Get current best practices for the specific technology stack
- Verify API compatibility and latest features

### Troubleshooting
- When encountering errors, check for recent changes in library documentation
- Get current workarounds for known issues
- Verify deprecation warnings and migration paths

### Architecture Decisions
- Use Context7 MCP to validate technology choices
- Get current performance recommendations
- Check for security best practices

This ensures our implementation uses the most current patterns and avoids deprecated approaches.