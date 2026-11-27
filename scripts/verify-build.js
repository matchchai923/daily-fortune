const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'dist','index.html'),'utf8');
// 取最后一个 script 块（main.js 编译后），但需要全部脚本按顺序执行。这里直接执行全部 script 块。
const blocks=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);

const CALLS={texts:[]};
class El{
  constructor(id){this.id=id;this.value='';this.textContent='';this._html='';this.style={};this.children=[];
    this.classList={add(){},remove(){},toggle(){},contains(){return false}}}
  set innerHTML(v){this._html=v} get innerHTML(){return this._html}
  set src(v){this._src=v} get src(){return this._src}
  add(o){if(o&&o.tag)this.children.push(o)}
  appendChild(o){this.children.push(o);return o}
  getContext(){return CTX}
}
const CTX={
  createLinearGradient(){return {addColorStop(){}}},
  fillRect(){},strokeRect(){},clearRect(){},
  fillText(t){CALLS.texts.push(String(t))},
  beginPath(){},arc(){},fill(){},stroke(){},moveTo(){},lineTo(){},save(){},restore(){},translate(){},rotate(){},drawImage(){},
  measureText(t){return {width:String(t).length*11}},
  set fillStyle(v){},set strokeStyle(v){},set font(v){},set textAlign(v){},set lineWidth(v){},set globalAlpha(v){}
};
global.self=global;
global.iztro=require(path.join(root,'src','vendor','iztro.min.js'));
const els={};
function getEl(id){return els[id]||(els[id]=new El(id))}
global.document={
  getElementById:getEl,
  createElement(tag){const e=new El('_'+tag);if(tag==='canvas'){e.width=0;e.height=0;e.toDataURL=()=>'data:image/png;base64,AAAA'}return e},
  querySelector(){return new El('q')},querySelectorAll(){return []},addEventListener(){}
};
global.window=global;global.navigator={userAgent:'test'};
global.innerWidth=400;global.innerHeight=800;
global.localStorage={_d:{},getItem(k){return this._d[k]===undefined?null:this._d[k]},setItem(k,v){this._d[k]=String(v)}};
global.requestAnimationFrame=()=>{};global.addEventListener=()=>{};global.alert=()=>{};
global.Option=function(v,t){return {value:v,text:t,tag:'option'}};

// 浏览器里多个 <script> 标签共享同一全局词法作用域，故拼接为一段整体执行（等价行为）
const allCode = blocks.join('\n;\n') +
  '\n;global.__T={makeShare,genMe,renderZod,setLastCards:v=>{lastCards=v},setRev:o=>{lastCards._rev=o}};';
new Function(allCode)();
const T=global.__T;
let pass=0,fail=0;
function ck(n,c,e){if(c){pass++;console.log('PASS',n)}else{fail++;console.log('FAIL',n,e||'')}}

console.log('[1] 塔罗卡');
CALLS.texts=[];
try{T.setLastCards([0]);T.setRev({0:false});T.makeShare('tr');
  ck('核心指引',CALLS.texts.includes('核心指引'));ck('三维指引',CALLS.texts.includes('三维指引'));
  ck('感情事业财运',['感情','事业','财运'].every(k=>CALLS.texts.includes(k)));
  ck('行动建议',CALLS.texts.includes('行动建议'));ck('牌名',CALLS.texts.some(t=>t.includes('愚者')));
}catch(e){ck('塔罗无异常',false,e.message)}

console.log('\n[2] 轻量命盘卡');
CALLS.texts=[];
try{getEl('meYear').value='1995';getEl('meMonth').value='6';getEl('meDay').value='15';
  getEl('meHour').value='';getEl('meGender').value='女';T.genMe();T.makeShare('me');
  ck('本命五行',CALLS.texts.includes('本命五行'));ck('生命数字',CALLS.texts.some(t=>t.startsWith('生命数字 ')));
  ck('专属签',CALLS.texts.some(t=>t.includes('专属签')));ck('四维星级',CALLS.texts.filter(t=>t==='★★★★★').length>=4);
}catch(e){ck('轻量卡无异常',false,e.message)}

console.log('\n[3] 真盘命盘卡');
CALLS.texts=[];
try{getEl('meYear').value='1995';getEl('meMonth').value='6';getEl('meDay').value='15';
  getEl('meHour').value='6';getEl('meGender').value='女';T.genMe();T.makeShare('me');
  ck('命主身主',CALLS.texts.some(t=>t.includes('命主 ')&&t.includes('身主 ')));
  ck('三方四正',CALLS.texts.includes('三 方 四 正'));ck('四柱乙亥',CALLS.texts.some(t=>t.includes('乙亥')));
  ck('流年虚岁',CALLS.texts.some(t=>t.includes('虚岁')));
}catch(e){ck('真盘卡无异常',false,e.message)}

console.log('\n[4] 星座卡');
CALLS.texts=[];
try{T.renderZod();T.makeShare('zo');
  ck('今日提示',CALLS.texts.includes('今日提示'));ck('幸运色',CALLS.texts.some(t=>t.includes('幸运色')));
  ck('象星座',CALLS.texts.some(t=>t.includes('象星座')));ck('四维星级',CALLS.texts.filter(t=>t==='★★★★★').length>=4);
}catch(e){ck('星座卡无异常',false,e.message)}

console.log('\n==== '+pass+'/'+(pass+fail)+' PASS ====');
process.exit(fail?1:0);
