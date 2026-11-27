/**
 * 构建脚本：src/ 多文件 → dist/index.html 单文件（内联 CSS + JS + iztro）
 * 用法：node build.js
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const srcDir = path.join(root, 'src');
const distDir = path.join(root, 'dist');

let html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');

// ---------- 1. 内联 CSS ----------
const css = fs.readFileSync(path.join(srcDir, 'style.css'), 'utf8');
html = html.replace(
  '<link rel="stylesheet" href="./style.css">',
  () => '<style>\n' + css + '</style>'
);

// ---------- 2. 内联 vendor（iztro） ----------
const iztro = fs.readFileSync(path.join(srcDir, 'vendor', 'iztro.min.js'), 'utf8');
html = html.replace(
  '<script src="./vendor/iztro.min.js"></script>',
  () => '<script>/* iztro v2.6.0 MIT inline · 零二次请求 */\n' + iztro + '\n</script>'
);

// ---------- 3. 内联业务脚本（按出现顺序） ----------
const jsFiles = ['core.js', 'data.js', 'tarot.js', 'zodiac.js', 'share.js', 'ziwei.js', 'main.js'];
for (const f of jsFiles) {
  const tag = '<script src="./js/' + f + '"></script>';
  if (!html.includes(tag)) throw new Error('未找到脚本标签: ' + tag);
  const code = fs.readFileSync(path.join(srcDir, 'js', f), 'utf8');
  html = html.replace(tag, () => '<script>\n' + code + '</script>');
}

// ---------- 4. 校验 ----------
const srcTags = (html.match(/<script[^>]*\bsrc=/g) || []).length;
const linkTags = (html.match(/<link[^>]*stylesheet/g) || []).length;
if (srcTags || linkTags) throw new Error('内联不完整：剩余外链 src=' + srcTags + ' link=' + linkTags);

const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
blocks.forEach((b, i) => {
  try { new Function(b); } catch (e) { throw new Error('script 块 ' + i + ' 语法错误: ' + e.message); }
});

// ---------- 5. 输出 ----------
fs.mkdirSync(distDir, { recursive: true });
const out = path.join(distDir, 'index.html');
fs.writeFileSync(out, html);

console.log('构建完成 -> dist/index.html');
console.log('  大小:', (Buffer.byteLength(html) / 1024).toFixed(1) + 'KB');
console.log('  script 块:', blocks.length, '| 外链:', srcTags + linkTags ? 'FAIL' : '0 (零外链)');
console.log('  语法校验:', 'PASS');
