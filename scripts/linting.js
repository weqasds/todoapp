// 自动安装和配置代码质量工具
const { execSync } = require('child_process');

// 安装依赖
execSync('pnpm add -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-vue prettier eslint-config-prettier eslint-plugin-prettier', { stdio: 'inherit' });

// 生成配置文件
const eslintConfig = `module.exports = {
  root: true,
  env: {
    node: true,
    es2021: true
  },
  extends: [
    'eslint:recommended',
    '@typescript-eslint/recommended',
    'plugin:vue/vue3-recommended',
    'prettier'
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    parser: '@typescript-eslint/parser',
    sourceType: 'module'
  },
  rules: {
    // 自定义规则
  }
};`;

require('fs').writeFileSync('.eslintrc.js', eslintConfig);
