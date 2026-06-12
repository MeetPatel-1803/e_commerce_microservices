const { defineConfig } = require('eslint/config');

module.exports = defineConfig([
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'commonjs',
      globals: {
        // Node / CommonJS globals
        process: 'readonly',
        console: 'readonly',
        require: 'readonly',
        module: 'readonly',
        exports: 'readonly',
        __dirname: 'readonly',
        __filename: 'readonly',
        setTimeout: 'readonly',
        setInterval: 'readonly',
        clearTimeout: 'readonly',
        clearInterval: 'readonly',
      },
    },
    rules: {
      'no-undef': 'error',
      semi: ['error', 'always'],
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
      'prefer-const': 'error',
      'no-var': 'error',
      'no-const-assign': 'error',
      camelcase: 'off',
    },
  },
  {
    files: ['**/validation/*.js'],
    rules: {
      camelcase: 'off',
      'id-match': [
        'error',
        '^[a-z]+(_[a-z0-9]+)*$',
        {
          properties: true,
          onlyDeclarations: false,
        },
      ],
    },
  },
]);
