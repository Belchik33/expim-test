import js from '@eslint/js';
import angular from 'angular-eslint';
import imports from 'eslint-plugin-import-x';
import jsdoc from 'eslint-plugin-jsdoc';
import ts from 'typescript-eslint';

export default ts.config(
  {
    files: ['src/**/*.ts'],
    extends: [js.configs.recommended, ...ts.configs.recommended, ...angular.configs.tsRecommended],
    plugins: { 'import-x': imports, jsdoc },
    rules: {
      eqeqeq: 'error',
      curly: 'error',
      'max-statements-per-line': ['error', { max: 1 }],
      'max-lines-per-function': ['error', { max: 25, skipBlankLines: true, skipComments: true }],
      'newline-per-chained-call': ['error', { ignoreChainWithDepth: 1 }],
      'no-debugger': 'error',
      'no-console': 'error',
      'max-classes-per-file': 'error',
      'no-restricted-syntax': [
        'error',
        { selector: 'Literal[regex]:not(VariableDeclarator > Literal)', message: 'Вынеси регулярное выражение в именованную константу.' },
        {
          selector: 'Program > ExportNamedDeclaration[declaration] ~ ExportNamedDeclaration[declaration]',
          message: 'Одна экспортируемая сущность на файл.',
        },
      ],
      'max-len': ['error', 140],
      'id-length': ['error', { min: 2, exceptions: ['a', 'b'], properties: 'never' }],
      '@typescript-eslint/no-inferrable-types': 'off',
      '@typescript-eslint/explicit-member-accessibility': 'error',
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true }],
      '@typescript-eslint/typedef': ['error', { variableDeclaration: true, memberVariableDeclaration: true }],
      '@typescript-eslint/array-type': ['error', { default: 'array' }],
      '@typescript-eslint/naming-convention': ['error', { selector: 'interface', format: ['PascalCase'], prefix: ['I'] }],
      '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'app', style: 'kebab-case' }],
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
      'import-x/order': [
        'error',
        { groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index']], 'newlines-between': 'always' },
      ],
      'jsdoc/require-jsdoc': [
        'error',
        {
          publicOnly: true,
          require: { ClassDeclaration: true, FunctionDeclaration: true },
          contexts: [
            'TSInterfaceDeclaration',
            'TSTypeAliasDeclaration',
            'ExportNamedDeclaration > VariableDeclaration',
            'PropertyDefinition[accessibility="public"]',
            'MethodDefinition[accessibility="public"]',
          ],
        },
      ],
    },
  },
  { files: ['src/**/*.spec.ts'], rules: { 'newline-per-chained-call': ['error', { ignoreChainWithDepth: 2 }] } },
  { files: ['src/pages/*/ui/**/*.ts'], rules: { 'no-restricted-imports': ['error', { patterns: ['**/api', '**/api/**'] }] } },
  {
    files: ['src/**/*.html'],
    extends: [...angular.configs.templateRecommended],
    rules: { '@angular-eslint/template/eqeqeq': 'error', '@angular-eslint/template/prefer-self-closing-tags': 'error' },
  },
);
