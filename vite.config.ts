import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    semi: true,
    singleQuote: true,
    trailingComma: 'all',
    printWidth: 100,
    tabWidth: 2,
    useTabs: false,
    arrowParens: 'always',
    bracketSpacing: true,
    endOfLine: 'lf',
    singleAttributePerLine: true,
    ignorePatterns: [
      'dist/**',
      'node_modules/**',
      '*.db',
      'package-lock.json',
      '.husky/**',
      'CHANGELOG.md',
    ],
  },
  staged: {
    '*.{json,yaml,yml,md}': 'vp fmt --write',
  },
});
