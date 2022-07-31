module.exports = {
  // https://eslint.org/docs/user-guide/configuring#configuration-cascading-and-hierarchy
  // This option interrupts the configuration hierarchy at this file
  // Remove this if you have an higher level ESLint config file (it usually happens into a monorepos)
  root: true,

  parserOptions: {
    parser: require.resolve('@typescript-eslint/parser'),
    extraFileExtensions: ['.tsx', '.ts'],
  },

  env: {
    browser: true,
    es2021: true,
    node: true,
  },

  // Rules order is important, please avoid shuffling them
  extends: [
    // Base ESLint recommended rules
    // 'eslint:recommended',

    // https://github.com/typescript-eslint/typescript-eslint/tree/master/packages/eslint-plugin#usage
    // ESLint typescript rules

    'plugin:@typescript-eslint/recommended',

    'prettier',
    'standard',
  ],

  plugins: [
    // required to apply rules which need type information

    '@typescript-eslint',

    // 'cypress'
    // https://github.com/typescript-eslint/typescript-eslint/issues/389#issuecomment-509292674
    // Prettier has not been included as plugin to avoid performance impact
    // add it as an extension for your IDE
  ],

  globals: {
    ga: 'readonly', // Google Analytics
    cordova: 'readonly',
    __statics: 'readonly',
    process: 'readonly',
    Capacitor: 'readonly',
    chrome: 'readonly',
  },

  // add your custom rules here

  rules: {
    // imports

    'import/first': 'warn',
    'import/order': [
      'warn',
      {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
        pathGroups: [
          {
            pattern: '@metopio-app/**',
            group: 'internal',
            position: 'before',
          },
          {
            pattern: 'common/**',
            group: 'internal',
            position: 'before',
          },
          {
            pattern: 'api/**',
            group: 'internal',
          },
          {
            pattern: 'boot/**',
            group: 'internal',
          },
          {
            pattern: 'types/**',
            group: 'internal',
          },
          {
            pattern: 'utils/**',
            group: 'internal',
          },
          {
            pattern: 'pages/**',
            group: 'internal',
          },
          {
            pattern: 'components/**',
            group: 'internal',
          },
        ],
        pathGroupsExcludedImportTypes: ['internal'],
        alphabetize: { order: 'asc' },
        'newlines-between': 'always',
      },
    ],
    'import/no-duplicates': 'warn',
    'import/named': 'off', // does not work with type definitions
    'import/default': 'warn',
    'import/export': 'warn',
    'import/no-deprecated': 'warn',
    'import/no-extraneous-dependencies': 'off',
    'import/namespace': 'warn',
    'import/extensions': 'off',
    'import/no-unresolved': 'off',
    'eol-last': 0,

    // Replicate Prettier settings
    'no-trailing-spaces': [
      'warn',
      {
        ignoreComments: true,
        skipBlankLines: false,
      },
    ],

    'comma-dangle': [
      'warn',
      {
        arrays: 'always-multiline',
        objects: 'always-multiline',
        imports: 'always-multiline',
        exports: 'always-multiline',
        functions: 'never',
      },
    ],
    semi: ['warn', 'never'],
    quotes: ['warn', 'single', { avoidEscape: true }],
    'arrow-parens': ['warn', 'as-needed'],
    indent: ['warn', 2, { SwitchCase: 1 }],
    'space-before-function-paren': [
      'warn',
      {
        anonymous: 'always',
        named: 'never',
        asyncArrow: 'always',
      },
    ],

    camelcase: 'warn',
    eqeqeq: 'warn',
    'no-console': 'off',
    'no-multi-spaces': 'off',
    'no-multiple-empty-lines': ['warn', { max: 1, maxEOF: 0 }],
    'no-new': 'off',
    'no-unused-vars': 'off',
    'no-var': 'warn',
    'no-warning-comments': 'warn',
    'one-var': 'off',
    'padded-blocks': ['warn', 'never'],
    'prefer-promise-reject-errors': 'off',
    'space-before-blocks': 'warn',
    'spaced-comment': ['warn', 'always', { exceptions: ['*'] }],
    'prefer-const': 'warn',
    'no-restricted-globals': [
      'warn',
      {
        name: 'isNaN',
        message: 'Use Number.isNaN instead.',
      },
    ],

    // 'standard/object-curly-even-spacing': ['warn', 'always'],

    'standard/computed-property-even-spacing': 'off',

    'generator-star-spacing': 'off',

    'no-void': 'off',
    'multiline-ternary': 'off',

    // this rule, if on, would require explicit return type on the `render` function
    '@typescript-eslint/explicit-function-return-type': 'off',
    // in plain CommonJS modules, you can't use `import foo = require('foo')` to pass this rule, so it has to be disabled
    '@typescript-eslint/no-var-requires': 'off',
    // 'no-use-before-define': 'off',

    // The core 'no-unused-vars' rules (in the eslint:recommended ruleset)
    // does not work with type definitions
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': 'warn',
    'no-use-before-define': 'off',
  },
}