# Master-Starter

Template repository containing exported global Antigravity skills, rules, workflows, and sanitized MCP server configurations.

## Contents

### Skills (`.agents/skills/`)
- **`unslop`** (`.agents/skills/unslop/`): UI/UX polish and redesign skill (`SKILL.md`, `agents/openai.yaml`, `references/`, and `scripts/`).

### Rules (`.agents/rules/`)
- **`global-rules.md`** (`.agents/rules/global-rules.md`): Global agent execution rules exported from `%USERPROFILE%\.gemini\config\GEMINI.md` with `trigger: always_on` frontmatter.

### Workflows (`.agents/workflows/`)
- *(None exported — `%USERPROFILE%\.gemini\antigravity\global_workflows\` was not present; `.gitkeep` included to preserve the directory structure.)*

### MCP Server Configuration (`.agents/mcp_config.json`)
- **`.agents/mcp_config.json`**: Sanitized MCP configuration initialized with `{ "mcpServers": {} }` (local `%USERPROFILE%\.gemini\config\mcp_config.json` had no custom standalone MCP server entries). Add any custom server secrets using `${ENV_VAR_NAME}` placeholders rather than hardcoded credentials.
