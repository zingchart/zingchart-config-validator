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
  prefix = '',
  indentLevel = 0
): string[] {
  const lines: string[] = [];
  const indent = '    '.repeat(indentLevel);

  for (const key in tree) {
    const value = tree[key];

    if (typeof value === 'string') {
      lines.push(`${indent}${prefix}${key} → ${value}`);
    } else if (Array.isArray(value)) {
      // List each item with its index
      value.forEach((v, i) => {
        if (typeof v === 'string') {
          lines.push(`${indent}${prefix}${key} [${i}] → ${v}`);
        } else {
          // nested object inside array
          lines.push(...formatTreeifiedError(v, `${prefix}${key} [${i}] → `, indentLevel + 1));
        }
      });
    } else if (typeof value === 'object' && value !== null) {
      lines.push(`${indent}${prefix}${key}`);
      lines.push(...formatTreeifiedError(value, '', indentLevel + 1));
    }
  }

  return lines;
}