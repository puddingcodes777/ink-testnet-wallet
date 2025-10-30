module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    // Code Quality
    'no-console': ['warn', {allow: ['warn', 'error']}],
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['error', {argsIgnorePattern: '^_'}],
    'prefer-const': 'error',
    'no-var': 'error',

    // React Rules
    'react/jsx-no-bind': ['warn', {allowArrowFunctions: true}],
    'react-hooks/exhaustive-deps': 'warn',
    'react-native/no-inline-styles': 'warn',

    // TypeScript Rules
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/prefer-nullish-coalescing': 'warn',
    '@typescript-eslint/prefer-optional-chain': 'warn',
  },
};
