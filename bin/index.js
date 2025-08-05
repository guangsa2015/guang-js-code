#!/usr/bin/env node

const path = require('path');
const fs = require('fs');
// 引用混淆逻辑（而非加密）
const { obfuscateDirectory } = require('../lib/encryptor');

// 获取目录参数（保持必须指定目录的逻辑）
const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('❌  错误：必须指定要混淆的目录路径');
  console.log('用法：guang-js-code <目录路径>');
  console.log('示例：guang-js-code D:\\abc');
  console.log('      guang-js-code ./testjs');
  process.exit(1);
}

const targetDir = path.resolve(args[0]);

// 验证目录有效性
try {
  const stats = fs.statSync(targetDir);
  if (!stats.isDirectory()) {
    console.error(`❌  错误: ${targetDir} 不是有效的目录`);
    process.exit(1);
  }
} catch (error) {
  console.error(`❌  错误: 目录不存在 - ${targetDir}`);
  process.exit(1);
}

// 开始混淆
console.log(`🚀  开始混淆目录: ${targetDir}`);
obfuscateDirectory(targetDir);
console.log(`🏁  混淆处理完成`);
