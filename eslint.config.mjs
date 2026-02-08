import babelEslintParser from '@babel/eslint-parser';
import eslintJs from '@eslint/js';
import globals from 'globals';

export default [
  eslintJs.configs.recommended,
  {
    languageOptions: {
      parser: babelEslintParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          babelrc: false,
          configFile: false,
        },
      },
      globals: {
        ...globals.builtin,
        ...globals.browser,
        ...globals.commonjs,
      },
    },
    rules: {
      'quotes': ['error', 'single'],
      'prefer-const': 'error',
    },
  },
];
