import { ZingChartSchema } from '../schema/zingchart.schema.js';
import type { ValidationResult, ZingChartConfig } from './types.js';
import z from 'zod';

export function validateZingChartConfig(config: unknown): ValidationResult<ZingChartConfig> {
  const result = ZingChartSchema.safeParse(config);

  if (!result.success) {
    const tree = z.treeifyError(result.error);
    const cleanedError = cleanZodError(tree);
    const formatted = formatTreeifiedError(cleanedError).join('\n');

    return {
      success: false,
      errors: formatted,
    };
  }

  return {
    success: true,
    data: result.data,
  };
};

function cleanZodError(error: any) {
  error.errors = error.errors.filter((message: string) => !message.includes('Unrecognized keys:'));
  return error;
};

function formatTreeifiedError(
  tree: Record<string, any>,
  indentLevel = 0
): string[] {
  const lines: string[] = [];
  const indent = '    '.repeat(indentLevel);

  for (const key in tree) {
    const value = tree[key];
    if (typeof value === 'string') {
      // Direct message
      lines.push(`${indent}→ ${value}`);
    } else if (Array.isArray(value)) {
      value.forEach((v) => {
        if (typeof v === 'string') {
          lines.push(`${indent}→ ${v}`);
        } else if (typeof v === 'object' && v !== null) {
          // Nested object
          lines.push(...formatTreeifiedError(v, indentLevel));
        }
      });
    } else if (typeof value === 'object' && value !== null) {
      // Key name line
      if (key !== 'properties') lines.push(`${indent}${key}`);
      lines.push(...formatTreeifiedError(value, key === 'properties' ? indentLevel : indentLevel + 1));
    }
  }

  return lines;
}