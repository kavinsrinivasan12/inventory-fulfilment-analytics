import businessMetricsRaw from '../../content-source/business_metrics.sql?raw'
import reorderTriggerRaw from '../../content-source/reorder_trigger.sql?raw'

/**
 * Extracts an exact verbatim line slice (1-indexed inclusive) from a raw SQL file.
 * Preserves original logic, formatting, and comments without modification.
 */
export function extractSqlLines(rawSql, startLine, endLine) {
  const lines = rawSql.replace(/\r\n/g, '\n').split('\n')
  return lines.slice(startLine - 1, endLine).join('\n').trim()
}

export function getBusinessMetricSql(startLine, endLine) {
  return extractSqlLines(businessMetricsRaw, startLine, endLine)
}

export function getFullReorderTriggerSql() {
  return reorderTriggerRaw.replace(/\r\n/g, '\n').trim()
}

export function getReorderViewSnippet() {
  // Exact view definition for reorder_to_alert + log table from reorder_trigger.sql
  return extractSqlLines(reorderTriggerRaw, 100, 122)
}
