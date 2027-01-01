import js from '@eslint/js'
import {defineConfig, globalIgnores} from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'

export default defineConfig([
    globalIgnores(['build', 'coverage']),
    {
        files: ['**/*.{js,mjs,jsx}'],
        extends: [js.configs.recommended],
        plugins: {'react-hooks': reactHooks},
        languageOptions: {
            globals: globals.browser,
            parserOptions: {ecmaFeatures: {jsx: true}},
        },
        rules: {
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            'no-unused-vars': ['warn', {args: 'none', varsIgnorePattern: '^React$'}],
            'no-prototype-builtins': 'off',
        },
    },
])
