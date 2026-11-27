/* ============ 塔罗 ============ */
let lastCards=[];
function renderCards(list){
  const st=document.getElementById('trStage');st.innerHTML='';
  list.forEach(i=>{const t=TAROT[i];const el=document.createElement('div');el.className='card-face';
    el.innerHTML=`<div class="card-inner"><div class="side back">✦</div><div class="side front"><div class="ico">${t.i}</div><div class="nm">${t.n}</div><div class="rv"></div></div></div>`;
    el.onclick=()=>{if(el.classList.contains('flipped'))return;el.classList.add('flipped');
      const reversed=lastCards._rev[i];
      el.querySelector('.rv').textContent=reversed?'逆位':'正位';
      showTarotText();};st.appendChild(el)});
}
function drawTarot(n){
  const r=mulberry32(hashStr(todayKey()+'-tarot-'+Date.now()));
  const idx=[];while(idx.length<n){const i=Math.floor(r()*TAROT.length);if(!idx.includes(i))idx.push(i)}
  lastCards=idx;lastCards._rev={};idx.forEach(i=>lastCards._rev[i]=r()<.35);
  document.getElementById('trResult').style.display='none';
  renderCards(idx);
  document.getElementById('trFlipHint').classList.remove('hide');
}
let trArea='all';
function showTarotText(){
  const flipped=[...document.querySelectorAll('.card-face.flipped')].length;
  if(flipped<lastCards.length)return;
  document.getElementById('trFlipHint').classList.add('hide');
  document.getElementById('trResult').style.display='block';
  const areaNames={all:'综合',career:'事业',love:'感情',money:'财运'};
  const posName=['过去','现在','未来'];
  const body=lastCards.map((idx,k)=>{
    const t=TAROT[idx],rev=lastCards._rev[idx];
    const is3=lastCards.length===3;
    let s=`<div class="tr-card">`;
    s+=`<div class="tr-h">${t.i} ${t.n} · ${rev?'逆位':'正位'}${is3?' <span style="font-size:11px;color:var(--muted)">（'+posName[k]+'）</span>':''}</div>`;
    s+=`<div class="tr-key">${t.key}</div>`;
    s+=`<div class="tr-sec"><b>核心解读　</b>${rev?t.deepRev:t.deep}</div>`;
    if(trArea!=='all'){
      const txt=t[trArea][rev?1:0];
      s+=`<div class="tr-sec"><b>${areaNames[trArea]}面向　</b>${txt}</div>`;
    }
    s+=`<div class="tr-adv">✦ 行动建议：${t.advice}</div>`;
    s+=`</div>`;
    return s;
  }).join('');
  let sum='';
  if(lastCards.length===3){
    const revN=lastCards.filter(i=>lastCards._rev[i]).length;
    const tone=revN===0?'三张牌能量同向，形成一股清晰的合力——你正走在一条顺畅的路上，放手去做。'
      :revN===1?'主基调明确，但有一处卡点需要你正视。处理好那一环，整体就会打通。'
      :'逆位偏多，说明内在阻力大于外在机会。先向内清理，别急着向外推进。';
    const chain=lastCards.map(i=>TAROT[i].key.split(' · ')[0]).join(' → ');
    sum=`<div class="tr-sum"><b style="color:var(--gold-lt)">牌阵综合解读</b><br>${tone}<br><span style="color:var(--muted)">脉络：${chain}</span><br>把「过去」当作经验，把「现在」当作着力点，让「未来」成为方向——三张牌不是预言，而是一张可选的地图。</div>`;
  }
  document.getElementById('trText').innerHTML=body+sum;
}
document.getElementById('trDraw').onclick=()=>drawTarot(1);
document.getElementById('trThree').onclick=()=>drawTarot(3);
document.querySelectorAll('.area-tab').forEach(t=>t.onclick=()=>{
  trArea=t.dataset.a;
  document.querySelectorAll('.area-tab').forEach(x=>x.classList.remove('on'));
  t.classList.add('on');
  if(lastCards.length&&[...document.querySelectorAll('.card-face.flipped')].length===lastCards.length)showTarotText();
});
