/* ============ 分享卡（本地 canvas，不上传）v3 内容丰富版 ============ */
function makeShare(kind){
  const c=document.createElement('canvas');c.width=750;c.height=1700;const x=c.getContext('2d');
  const GOLD='#C8A951',LT='#f8dc4a',TXT='#f3ede2',MUTED='#a89bc4',GREEN='#7ee0a8';
  const F='-apple-system,"PingFang SC","Microsoft YaHei",sans-serif';
  /* 背景 */
  const bg=x.createLinearGradient(0,0,0,1700);bg.addColorStop(0,'#1c1238');bg.addColorStop(.55,'#140d2b');bg.addColorStop(1,'#0b0719');
  x.fillStyle=bg;x.fillRect(0,0,750,1700);
  /* 星点装饰（固定种子，卡面稳定） */
  const rnd=mulberry32(20261127);
  for(let i=0;i<110;i++){const px=rnd()*750,py=rnd()*1700,rr=rnd()*1.6+.3;
    x.fillStyle='rgba(248,220,74,'+(rnd()*.5+.15).toFixed(2)+')';x.beginPath();x.arc(px,py,rr,0,7);x.fill()}
  /* 外框 + 内框 + 四角 */
  x.strokeStyle='rgba(200,169,81,.55)';x.lineWidth=2;x.strokeRect(26,26,698,1648);
  x.strokeStyle='rgba(200,169,81,.22)';x.lineWidth=1;x.strokeRect(38,38,674,1624);
  x.strokeStyle=GOLD;x.lineWidth=3;
  [[26,26,1,1],[724,26,-1,1],[26,1674,1,-1],[724,1674,-1,-1]].forEach(([cx,cy,sx,sy])=>{
    x.beginPath();x.moveTo(cx,cy+22*sy);x.lineTo(cx,cy);x.lineTo(cx+22*sx,cy);x.stroke()});
  /* 工具函数 */
  const center=(t,y,font,color)=>{x.font=font+' '+F;x.fillStyle=color;x.textAlign='center';x.fillText(t,375,y)};
  const left=(t,px,y,font,color)=>{x.font=font+' '+F;x.fillStyle=color;x.textAlign='left';x.fillText(t,px,y)};
  const line=(y)=>{x.strokeStyle='rgba(200,169,81,.3)';x.lineWidth=1;x.beginPath();x.moveTo(90,y);x.lineTo(660,y);x.stroke()};
  const box=(bx,by,bw,bh,fill,stroke)=>{x.fillStyle=fill;x.strokeStyle=stroke;x.lineWidth=1;x.fillRect(bx,by,bw,bh);x.strokeRect(bx,by,bw,bh)};
  const para=(t,y,size)=>{x.fillStyle=TXT;x.font=size+' '+F;wrapText(x,t,108,y,534,30,2)};
  const starRow=(name,lv,y)=>{left(name,105,y+8,'24px',TXT);
    left('★★★★★',215,y+8,'26px','rgba(255,255,255,.13)');left('★'.repeat(lv),215,y+8,'26px',LT)};
  /* 顶部品牌 */
  center('✦  每 日 运 势  ✦',118,'bold 34px',LT);
  center(todayKey(),158,'20px',MUTED);
  line(182);

  if(kind==='tr'){
    /* ===== 塔罗卡：牌面 + 核心指引 + 三维指引 + 行动建议 ===== */
    const i=lastCards.length?lastCards[0]:Math.floor(Math.random()*TAROT.length);
    const t=TAROT[i],rev=lastCards.length&&lastCards._rev[i],v=rev?1:0;
    center('🔮  今日塔罗指引',240,'bold 30px',GOLD);
    x.fillStyle='rgba(200,169,81,.1)';x.beginPath();x.arc(375,375,100,0,7);x.fill();
    x.strokeStyle='rgba(200,169,81,.5)';x.lineWidth=2;x.beginPath();x.arc(375,375,100,0,7);x.stroke();
    center(t.i,350,'68px',TXT);
    center(t.n+(rev?' · 逆位':' · 正位'),478,'bold 38px',LT);
    center(t.key,522,'24px',GOLD);
    center(rev?t.rev:t.up,560,'21px',MUTED);
    line(588);
    box(80,610,590,196,'rgba(200,169,81,.06)','rgba(200,169,81,.25)');
    left('核心指引',108,650,'bold 22px',GOLD);
    x.fillStyle=TXT;x.font='24px '+F;wrapText(x,rev?t.deepRev:t.deep,108,692,534,34,4);
    left('三维指引',108,858,'bold 22px',GOLD);
    [['感情',t.love[v]],['事业',t.career[v]],['财运',t.money[v]]].forEach((p,i)=>{
      const yy=900+i*92;left(p[0],108,yy,'20px',GOLD);para(p[1],yy+34,'22px');
    });
    box(80,1190,590,116,'rgba(90,200,140,.08)','rgba(90,200,140,.35)');
    left('行动建议',108,1230,'bold 22px',GREEN);para(t.advice,1268,'22px');
    center('愿你星光相伴',1410,'28px',MUTED);
  }else if(kind==='me'&&meData&&meData.ziwei){
    /* ===== 真盘命盘卡：四柱 + 命宫 + 命主身主 + 三方四正 + 四维 + 流年 ===== */
    const zw=meData.ziwei;
    center('✦  我的专属命盘  ✦',240,'bold 32px',LT);
    center(meData.sign+' · '+meData.zod,286,'28px',GOLD);
    box(70,318,610,96,'rgba(200,169,81,.07)','rgba(200,169,81,.3)');
    center(zw.chineseDate||'',382,'bold 30px',LT);
    center('命宫主星',440,'22px',MUTED);
    center(zw.soulStars,484,'bold 38px',TXT);
    x.fillStyle=MUTED;x.font='21px '+F;wrapText(x,zw.trait.t||'',100,528,550,30,2);
    line(578);
    center('命主 '+zw.soulStar+'　·　身主 '+zw.bodyStar+'　·　身宫在'+zw.bodyPalaceName,616,'22px',GOLD);
    center('三 方 四 正',660,'bold 23px',GOLD);
    if(zw.tri){
      const t=zw.tri;
      [['命宫',t.target],['迁移',t.opposite],['财帛',t.wealth],['官禄',t.career]].forEach((p,i)=>{
        const yy=706+i*44;
        const s=p[1]&&p[1].stars&&p[1].stars.length?p[1].stars.join('、'):'无主星';
        left(p[0]+' · '+s,105,yy,'21px',TXT);
      });
    }
    line(898);
    center('四 维 运 势',936,'bold 24px',GOLD);
    const dims=meData.dims||[3,3,3,3];
    DIMN.forEach((n,i)=>starRow(n,dims[i]||3,975+i*56));
    line(1180);
    if(zw.year){
      center(zw.year.gan+' 年 · 虚岁 '+zw.year.age,1222,'bold 26px',LT);
      const ji=(zw.muta&&zw.muta.year.find(v=>v.type==='ji')||{}).star||'';
      if(ji)center('流年化忌 · '+ji+'　提醒：'+starNature(ji).split('、')[0],1266,'22px',MUTED);
      if(zw.year.areas&&zw.year.areas.length){
        center(zw.year.areas.map(a=>a.name+':'+(a.stars.map(s=>s.name).join('')||'—')).join('  '),1310,'19px',GOLD);
      }
    }
    center('愿你星光相伴',1410,'26px',MUTED);
  }else if(kind==='me'){
    /* ===== 轻量命盘卡：星座 + 四维 + 五行 + 生命数字 + 专属签 ===== */
    center('✦  我的专属命盘  ✦',250,'bold 34px',LT);
    center(meData.sign+' · '+meData.zod,320,'bold 52px',TXT);
    center(meData.shengxiao+'年 · '+meData.wx+'命 · 生命数字'+meData.life,380,'24px',GOLD);
    line(420);
    center('四 维 运 势',470,'bold 24px',GOLD);
    const dims=meData.dims||[3,3,3,3];
    DIMN.forEach((n,i)=>starRow(n,dims[i]||3,510+i*60));
    line(740);
    center('本命五行',782,'bold 22px',GOLD);para((WUXING[meData.wx]||{}).d||'',820,'22px');
    center('生命数字 '+meData.life,920,'bold 22px',GOLD);para(LIFE_TIP[meData.life]||'',958,'22px');
    center('【专属签】'+(meData.zodText||''),1080,'22px',MUTED);
    center('愿你星光相伴',1410,'28px',MUTED);
  }else{
    /* ===== 星座卡：符号 + 四维 + 今日提示 + 幸运色/数 ===== */
    const z=ZOD[curZod];
    center('✦  今日星座运势  ✦',250,'bold 32px',LT);
    center(z[0],360,'96px',TXT);
    center(z[1],445,'bold 40px',LT);
    center(z[2]+'象星座',490,'22px',GOLD);
    line(525);
    center('四 维 运 势',570,'bold 24px',GOLD);
    const r=mulberry32(hashStr(todayKey()+'-zod-'+curZod));
    Math.floor(r()*5); // 与页面等级序列对齐
    DIMN.forEach((n,i)=>starRow(n,2+Math.floor(r()*4),615+i*58));
    line(835);
    center('今日提示',878,'bold 22px',GOLD);para(pick(r,ZOTIP),916,'22px');
    center('幸运色 · '+pick(r,['金','翠绿','天蓝','珊瑚橘','丁香紫'])+'　　幸运数 · '+(1+Math.floor(r()*9)),1030,'22px',GOLD);
    center('愿你星光相伴',1410,'28px',MUTED);
  }
  center('—— 仅供娱乐 · 每日运势 ——',1610,'20px',GOLD);
  const url=c.toDataURL('image/png');
  document.getElementById('shareImg').src=url;document.getElementById('modal').classList.add('on');
}
/* canvas 自动换行 */
function wrapText(ctx,text,x,y,maxW,lineH,maxLines){
  const chars=[...String(text)];let line='',n=0;
  for(const ch of chars){
    if(ctx.measureText(line+ch).width>maxW&&line){ctx.fillText(line,x,y+n*lineH);line=ch;n++;if(n>=maxLines-1)break}
    else line+=ch;
  }
  if(line&&n<maxLines)ctx.fillText(line,x,y+n*lineH);
}
document.getElementById('trShare').onclick=()=>makeShare('tr');
document.getElementById('zoShare').onclick=()=>makeShare('zo');
document.getElementById('meShare').onclick=()=>makeShare('me');
document.getElementById('modalClose').onclick=()=>document.getElementById('modal').classList.remove('on');
