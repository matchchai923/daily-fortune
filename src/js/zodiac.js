/* ============ 星座 ============ */
let curZod=0;
(function(){
  const g=document.getElementById('zodGrid');
  ZOD.forEach((z,i)=>{const e=document.createElement('div');e.className='zod'+(i===0?' on':'');
    e.innerHTML=`<div class="i">${z[0]}</div><div class="n">${z[1]}</div>`;
    e.onclick=()=>{curZod=i;[...g.children].forEach(c=>c.classList.remove('on'));e.classList.add('on');renderZod()};g.appendChild(e)});
  renderZod();
})();
function renderZod(){
  const r=mulberry32(hashStr(todayKey()+'-zod-'+curZod)),z=ZOD[curZod];
  document.getElementById('zoCoin').textContent=z[0];
  document.getElementById('zoName').textContent=z[1]+' · '+['低迷','平稳','小吉','吉','大吉'][Math.floor(r()*5)];
  document.getElementById('zoDims').innerHTML=DIMN.map(n=>`<div class="dim"><div class="dim-n">${n}</div><div class="stars-row">${starStr(2+Math.floor(r()*4))}</div></div>`).join('');
  document.getElementById('zoTip').textContent=pick(r,ZOTIP);
  document.getElementById('zoColor').textContent=pick(r,['金','翠绿','天蓝','珊瑚橘','丁香紫']);
  document.getElementById('zoNum').textContent=1+Math.floor(r()*9);
}
