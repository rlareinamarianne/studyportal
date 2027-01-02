#!/usr/bin/env node
'use strict';

/**
 * 小五學生學習平台 — 建置預算、未使用檔案、無障礙與 GitHub Pages 子路徑靜態檢查
 * 執行方式：node tests/check-build.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const BUDGET = {
  appTotalKB: 840,       // HTML + JS + CSS + SW + Manifest
  dataTotalKB: 1650,     // data/*.js 全部題庫（含五上補強、五下、六年級與 8 份數學模擬試卷）
  singleAppFileKB: 200,  // 單一應用檔上限
  singleDataFileKB: 320  // 單一題庫檔上限
};

let errors = [];
let warnings = [];

const htmlFiles = fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).sort();
const jsFiles = fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js')).map(f => 'js/' + f).sort();
const cssFiles = fs.readdirSync(path.join(ROOT, 'css')).filter(f => f.endsWith('.css')).map(f => 'css/' + f).sort();
const dataFiles = fs.readdirSync(path.join(ROOT, 'data')).filter(f => f.endsWith('.js')).map(f => 'data/' + f).sort();

// 1. Bundle 體積預算檢查
let appBytes = 0;
let dataBytes = 0;
const appTargets = [...htmlFiles, ...jsFiles, ...cssFiles, 'sw.js', 'manifest.json'];
for (const rel of appTargets) {
  const sz = fs.statSync(path.join(ROOT, rel)).size;
  appBytes += sz;
  if (sz / 1024 > BUDGET.singleAppFileKB) {
    errors.push(`單一應用檔超過預算 (${(sz / 1024).toFixed(1)} KB > ${BUDGET.singleAppFileKB} KB): ${rel}`);
  }
}
for (const rel of dataFiles) {
  const sz = fs.statSync(path.join(ROOT, rel)).size;
  dataBytes += sz;
  if (sz / 1024 > BUDGET.singleDataFileKB) {
    errors.push(`單一題庫檔超過預算 (${(sz / 1024).toFixed(1)} KB > ${BUDGET.singleDataFileKB} KB): ${rel}`);
  }
}
const appKB = appBytes / 1024;
const dataKB = dataBytes / 1024;
if (appKB > BUDGET.appTotalKB) errors.push(`應用總體積超過預算 (${appKB.toFixed(1)} KB > ${BUDGET.appTotalKB} KB)`);
if (dataKB > BUDGET.dataTotalKB) errors.push(`題庫總體積超過預算 (${dataKB.toFixed(1)} KB > ${BUDGET.dataTotalKB} KB)`);

// 2. GitHub Pages 子路徑相容性（禁止硬編碼根路徑 /，確認 404.html 存在）
if (!fs.existsSync(path.join(ROOT, '404.html'))) {
  errors.push('缺少 404.html（GitHub Pages 深連結與錯誤路徑兜底頁）');
}
for (const rel of appTargets) {
  if (rel === '404.html') continue; // 404.html 動態推導 /repo-name/
  const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const hits = txt.match(/(?:href|src|action|fetch|register|location\.href)\s*[=(]\s*['"]\/(?!\/)[^'"]*['"]/g);
  if (hits) {
    errors.push(`偵測到硬編碼根路徑（不相容 GitHub Pages 子路徑）於 ${rel}: ${hits.join(', ')}`);
  }
}

// 3. Service Worker 預快取完整性與未使用資產檢查
const swTxt = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const assetsMatch = swTxt.match(/CORE_ASSETS\s*=\s*(\[[\s\S]*?\]);/);
if (!assetsMatch) {
  errors.push('sw.js 缺少 CORE_ASSETS 定義');
} else {
  const coreAssets = JSON.parse(assetsMatch[1]);
  const swSet = new Set(coreAssets.map(a => a.replace(/^\.\//, '')));
  for (const a of coreAssets) {
    if (a === './') continue;
    if (!fs.existsSync(path.join(ROOT, a))) {
      errors.push(`sw.js CORE_ASSETS 引用了不存在的檔案：${a}`);
    }
  }
  // 確保每個 js / css / data 檔案都有納入離線快取且被至少一個 HTML 引用
  const allHtmlJoined = htmlFiles.map(h => fs.readFileSync(path.join(ROOT, h), 'utf8')).join('\n');
  for (const rel of [...jsFiles, ...cssFiles, ...dataFiles]) {
    if (!swSet.has(rel)) errors.push(`檔案尚未納入 sw.js 離線預快取：${rel}`);
    if (!allHtmlJoined.includes(rel)) warnings.push(`疑似未使用的靜態檔案（未被任何 HTML 引用）：${rel}`);
  }
}

// 4. 靜態 HTML 外部引用完整性檢查（剝除 script 內文避免模板字串誤判）
for (const h of htmlFiles) {
  const htmlNoScript = fs.readFileSync(path.join(ROOT, h), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => {
    const open = m.match(/^<script\b[^>]*>/i);
    return open ? open[0] + '</script>' : '';
  });
  const refs = [...htmlNoScript.matchAll(/(?:src|href)=["']([^"']+)["']/gi)].map(m => m[1]);
  for (const ref of refs) {
    if (/^(?:https?:|mailto:|tel:|#|data:|javascript:)/i.test(ref)) continue;
    const cleanRef = ref.replace(/^\.\//, '').split(/[?#]/)[0];
    if (!cleanRef) continue;
    if (!fs.existsSync(path.join(ROOT, cleanRef))) {
      errors.push(`${h} 引用了不存在的本地資源：${ref}`);
    }
  }
}

// 5. 無障礙基準檢查
const cssTxt = fs.readFileSync(path.join(ROOT, 'css', 'kid-touch.css'), 'utf8');
if (!/:focus-visible/.test(cssTxt)) errors.push('css/kid-touch.css 缺少 :focus-visible 焦點可見樣式');
if (!/prefers-reduced-motion/.test(cssTxt)) errors.push('css/kid-touch.css 缺少 prefers-reduced-motion 支援');
if (!/min-height:\s*44px/.test(cssTxt)) errors.push('css/kid-touch.css 缺少 44px 觸控目標下限');

console.log('=== 建置體積與 GitHub Pages 靜態部署檢查 ===');
console.log(`App Bundle : ${appKB.toFixed(1)} KB / ${BUDGET.appTotalKB} KB`);
console.log(`Data Bundle: ${dataKB.toFixed(1)} KB / ${BUDGET.dataTotalKB} KB`);
console.log(`Total      : ${(appKB + dataKB).toFixed(1)} KB`);
console.log(`Warnings   : ${warnings.length}`);
warnings.forEach(w => console.warn('  [WARN]', w));
console.log(`Errors     : ${errors.length}`);
errors.forEach(e => console.error('  [ERROR]', e));

if (errors.length > 0) process.exit(1);
console.log('\n[PASS] 建置預算、子路徑相容性、Service Worker 完整性與無障礙檢查全數通過！');
