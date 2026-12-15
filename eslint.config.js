const {defineConfig} = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierRecommended = require('eslint-plugin-prettier/recommended');
const reactNativePlugin = require('eslint-plugin-react-native');

module.exports = defineConfig([
  {
    ignores: ['node_modules/**', '.expo/**', 'dist/**', 'build/**'],
  },
  ...expoConfig,
  prettierRecommended,
  {
    files: ['src/**/*.{ts,tsx}', 'index.ts'],
    plugins: {
      'react-native': reactNativePlugin,
    },
    rules: {
      'max-len': ['warn', {code: 120, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true}],
      'no-console': 'warn',
      'no-alert': 'warn',
      'no-param-reassign': ['error', {props: true, ignorePropertyModificationsFor: ['state']}],
      'no-var': 'error',
      'react/prop-types': 'off',
      'react/require-default-props': 'off',
      'react-hooks/exhaustive-deps': 'warn',
      'react-native/no-inline-styles': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', {argsIgnorePattern: '^_'}],
      'prettier/prettier': 'warn',
    },
  },
]);
