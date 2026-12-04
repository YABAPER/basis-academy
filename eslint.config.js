export default [
  {
    files: ['**/*.{js,mjs,cjs,ts,tsx,astro}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        browser: true,
        node: true,
        es2024: true,
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
      'prefer-const': 'error',
      'no-var': 'error',
    },
  },
  {
    files: ['**/*.astro'],
    processor: 'astro/astro',
    rules: {
      'astro/no-unused-define-vars': 'warn',
      'astro/missing-client-only-directive-value': 'warn',
      'astro/no-set-text-directive': 'warn',
    },
  },
];