// This worksheet helper is separate from the MCP runtime.
// Permit only the read-only lookup_rule operation; deny everything else.
export function isPermittedTool(name) {
  return name === 'lookup_rule';
}
