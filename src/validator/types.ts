import { z, ZodError } from 'zod';
import { ZingChartSchema } from '../schema/zingchart.schema.js';

export type ZingChartConfig = z.infer<typeof ZingChartSchema>;

export type ValidationResult<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      errors: any;
    };