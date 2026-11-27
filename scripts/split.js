/**
 * 一次性切分脚本：把单文件 index.html 拆成 src/ 工程结构
 * 运行：node scripts/split.js
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// ---------- 1. 抽出 style ----------
const styleM = html.match(/<style>([\s\S]*?)<\/style>/);
if (!styleM) throw new Error('style 块未找到');
const css = styleM[1].trim() + '\n';

// ---------- 2. 抽出主脚本 ----------
const sIdx = html.indexOf('\n<script>\n');
const sTag = '\n<script>\n';
const eIdx = html.lastIndexOf('</script>');
if (sIdx < 0 || eIdx < 0) throw new Error('主脚本块未找到');
const js = html.slice(sIdx + sTag.length, eIdx);

// ---------- 3. 按段落标记切分 ----------
const marks = [
  ['core1', '/* ============ 日期种子随机'],
  ['data', '/* ============ 数据 ============ */'],
  ['core2', '/* ============ 星空背景'],
  ['tarot', '/* ============ 塔罗'],
  ['zodiac', '/* ============ 星座'],
  ['share', '/* ============ 分享卡'],
  ['ziwei', '/* ============ 专属命盘'],
  ['main', '/* ============ Tab 切换'],
];
const pos = marks.map(([k, s]) => {
  const i = js.indexOf(s);
  if (i < 0) throw new Error('标记未找到: ' + k + ' -> ' + s);
  return { k, i };
});
for (let i = 1; i < pos.length; i++) {
  if (pos[i].i <= pos[i - 1].i) throw new Error('标记顺序异常: ' + pos[i].k);
}

const seg = {};
for (let i = 0; i < pos.length; i++) {
  const start = pos[i].i;
  const end = i + 1 < pos.length ? pos[i + 1].i : js.length;
  seg[pos[i].k] = js.slice(start, end);
}

// core = core1（工具函数）+ core2（星空/通用渲染）
const files = {
  'js/core.js': '/* 核心工具：种子随机 / 日期 / 星空背景 / 通用渲染 */\n' +
    seg.core1.trim() + '\n\n' + seg.core2.trim() + '\n',
  'js/data.js': '/* 数据层：五行 / 宜忌 / 签文 / 塔罗牌义 / 星座 / 生命数字 */\n' + seg.data.trim() + '\n',
  'js/tarot.js': seg.tarot.trim() + '\n',
  'js/zodiac.js': seg.zodiac.trim() + '\n',
  'js/share.js': seg.share.trim() + '\n',
  'js/ziwei.js': seg.ziwei.trim() + '\n',
  'js/main.js': seg.main.trim() + '\n',
};

// ---------- 4. 输出 src/ ----------
const srcDir = path.join(root, 'src');
fs.rmSync(srcDir, { recursive: true, force: true });
fs.mkdirSync(path.join(srcDir, 'js'), { recursive: true });
fs.mkdirSync(path.join(srcDir, 'vendor'), { recursive: true });
fs.writeFileSync(path.join(srcDir, 'style.css'), css);
for (const [rel, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(srcDir, rel), content);
}
// vendor 同步
fs.copyFileSync(path.join(root, 'iztro.min.js'), path.join(srcDir, 'vendor', 'iztro.min.js'));

// ---------- 5. 生成 src/index.html 骨架 ----------
let skeleton = html
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="./style.css">')
  .replace('<script src="./iztro.min.js"></script>', '<script src="./vendor/iztro.min.js"></script>');

const scriptTags = [
  '<script src="./js/core.js"></script>',
  '<script src="./js/data.js"></script>',
  '<script src="./js/tarot.js"></script>',
  '<script src="./js/zodiac.js"></script>',
  '<script src="./js/share.js"></script>',
  '<script src="./js/ziwei.js"></script>',
  '<script src="./js/main.js"></script>',
].join('\n');

const mainBlockStart = skeleton.indexOf('\n<script>\n');
const mainBlockEnd = skeleton.lastIndexOf('</script>') + '</script>'.length;
skeleton = skeleton.slice(0, mainBlockStart) + '\n' + scriptTags + '\n' +
  skeleton.slice(mainBlockEnd);

fs.writeFileSync(path.join(srcDir, 'index.html'), skeleton);

// ---------- 6. 等价性自检：按加载顺序拼回，与原始脚本比对 ----------
const rejoined = [
  seg.core1.trim(), seg.data.trim(), seg.core2.trim(),
  seg.tarot.trim(), seg.zodiac.trim(), seg.share.trim(), seg.ziwei.trim(), seg.main.trim(),
].join('\n');

const norm = s => s.replace(/\r\n/g, '\n').replace(/\s+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
const same = norm(rejoined) === norm(js);
console.log('切分完成');
console.log('  原始脚本字符数:', js.length);
console.log('  拼回脚本字符数:', rejoined.length);
console.log('  语义等价（去空白归一）:', same ? 'PASS' : 'FAIL');
console.log('  src 文件:', Object.keys(files).join(', ') + ', style.css, vendor/iztro.min.js, index.html');

if (!same) {
  // 输出首个差异位置帮助定位
  const a = norm(js), b = norm(rejoined);
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  console.log('  首个差异位置:', i);
  console.log('  原始:', JSON.stringify(a.slice(i - 40, i + 60)));
  console.log('  拼回:', JSON.stringify(b.slice(i - 40, i + 60)));
  process.exit(1);
}
