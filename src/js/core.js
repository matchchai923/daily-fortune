/* 核心工具：种子随机 / 日期 / 星空背景 / 通用渲染 */
/* ============ 日期种子随机（同一天结果稳定） ============ */
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const pick=(rng,arr)=>arr[Math.floor(rng()*arr.length)];

/* ============ 星空背景 ============ */
(function(){const c=document.getElementById('stars'),x=c.getContext('2d');let s=[];
  function init(){c.width=innerWidth;c.height=innerHeight;s=Array.from({length:90},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.4+.3,a:Math.random(),v:(Math.random()*.02+.005)}))}
  function draw(){x.clearRect(0,0,c.width,c.height);s.forEach(p=>{p.a+=p.v;if(p.a>1||p.a<0)p.v*=-1;x.globalAlpha=Math.abs(p.a);x.fillStyle='#f8dc4a';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(draw)}
  init();addEventListener('resize',init);draw()})();

/* ============ 通用渲染 ============ */
function starStr(n){return '★'.repeat(n)+'<span class="off">'+'★'.repeat(5-n)+'</span>'}
document.getElementById('dateLine').textContent=todayKey()+' · 每日运势由日期算法生成';
