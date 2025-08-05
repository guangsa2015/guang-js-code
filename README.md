# guang-js-code

一个用于加密指定目录下所有JS文件的工具，会替换原文件并跳过已加密的文件。【请先将原文件备份！！！】

## 安装
# 全局安装 
npm install -g guang-js-code

# 本地安装
npm install guang-js-code --save-dev

## 使用方法
# 加密指定目录及其子目录下的所有JS文件
guang-js-code D:\\abc

# 或使用相对路径
guang-js-code ./src
## 特点

- 加密指定目录及其子目录下的所有.js文件
- 直接替换原文件，不创建额外文件
- 会跳过已经加密过的文件
- 基于javascript-obfuscator混淆库字典