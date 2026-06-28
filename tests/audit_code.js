/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import path from 'path';

console.log('====================================================');
console.log('🔍 LIVE CODEBASE AUDIT & SECURITY SCANNER');
console.log('====================================================\n');

function scanDir(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === '.git' || file === 'dist') continue;
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      scanDir(filePath, fileList);
    } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const allFiles = scanDir('d:/Rebuild Apps/Games/city-builder');
let todoCount = 0;
let fixmeCount = 0;
let secretAlerts = 0;
let totalLines = 0;

allFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  totalLines += lines.length;

  lines.forEach((line, index) => {
    if (line.includes('TODO')) todoCount++;
    if (line.includes('FIXME')) fixmeCount++;
    if (line.includes('sk_live') || line.includes('AKIA') || (line.includes('password:') && !line.includes('process.env'))) {
      secretAlerts++;
      console.log(`⚠️ Potential Secret in ${file}:${index + 1}: ${line.trim()}`);
    }
  });
});

console.log(`✅ Scanned ${allFiles.length} source code files (${totalLines} lines of code).`);
console.log(`📊 Scan Findings: TODOs: ${todoCount} | FIXMEs: ${fixmeCount} | Hardcoded Secrets: ${secretAlerts}`);
