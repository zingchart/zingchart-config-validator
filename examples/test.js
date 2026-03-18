import { validateZingChartConfig } from '../dist/validator/validate.js';
// import { validateZingChartConfig } from 'zingchart-config-validator';
import * as z from 'zod';

const validConfig = {
  type: 'bar',
  series: [{
      values: [20, 40, 25, 50, 15, 45, 0, 0]
    },
    {
      values: [null, null, 21, 18, 59, 50, 28, 33]
    }
  ]
}; 

const invalidConfig = {
  type: 'bar',
  fake: true, // This should cause a validation error
  series: [{
      values: [20, 40, 25, 50, 15, 45, 0, 0]
    },
    {
      values: [null, null, 21, 18, 59, 50, 28, 33]
    }
  ],
};

function validateConfig(name, config) {
  const result = validateZingChartConfig(config);

  if (!result.success) {
    console.error(`${name} is invalid!\n${result.errors}\n`);
  } else {
    console.log(`${name} is valid!\n`);
  };
};

validateConfig('Config 1', validConfig);
validateConfig('Config 2', invalidConfig);