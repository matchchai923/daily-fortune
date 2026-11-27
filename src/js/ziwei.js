/* ============ 专属命盘（生日算法，全部本地） ============ */
let meData=null;

/* ---- v2: iztro 真盘（可选） ---- */
const CHINESE_HOURS=['早子时 00-01','丑时 01-03','寅时 03-05','卯时 05-07','辰时 07-09','巳时 09-11',
  '午时 11-13','未时 13-15','申时 15-17','酉时 17-19','戌时 19-21','亥时 21-23','晚子时 23-24'];
const PALACE_ORDER=['命宫','兄弟','夫妻','子女','财帛','疾厄','迁移','仆役','官禄','田宅','福德','父母'];
/* 命宫主星性格：性格底色 / 天赋优势 / 需要留意（十四主星，本地文案，非网络） */
const STAR_TRAIT={
  '紫微':{t:'气度沉稳，天生带领导力，重格局也重体面，习惯站在统筹全局的位置。',g:'擅长定方向、整合资源，越到需要拍板负责的场合越显稳。',w:'要留意的是别太在意"被认可"，听取不同意见会让格局真正落地。'},
  '天机':{t:'思维灵动，善谋略与变通，心思细密，脑子总比别人多转几步。',g:'适合策划、分析、顾问类工作，能预判变化并提前布局。',w:'想得太多容易犹豫，给自己设个"想清楚就动手"的止损线会更好。'},
  '太阳':{t:'热情外放，光明坦荡，乐于付出与照亮他人，重名节与责任。',g:'天然的感染力让你适合公众、教育、服务类角色，付出常被看见。',w:'别把所有光都给别人，适当留些精力照顾自己的边界。'},
  '武曲':{t:'务实果决，重执行与结果，理财观念强，性格刚毅不轻言放弃。',g:'目标感极强，越是硬仗越能扛，财务与执行是你的主场。',w:'过于刚硬易显得不近人情，偶尔的柔软不会削弱你的力量。'},
  '天同':{t:'温和体贴，知足常乐，重感受与和谐，是团队里的润滑剂。',g:'共情力强，能化解紧张气氛，让人愿意亲近和信任你。',w:'太迁就容易委屈自己，该表达立场时不必一味退让。'},
  '廉贞':{t:'外柔内刚，重感情也讲原则，兼具理性与感性，行事有分寸。',g:'感情与规则的平衡感是你独特的能力，适合处理复杂人际。',w:'内心戏较多，把想法摊开说，比独自揣测更省力。'},
  '天府':{t:'稳重包容，善于守成与管理，气质从容，是可靠的压舱石。',g:'管理、守成、资源调度是你的长项，交给你的事让人放心。',w:'求稳容易错过窗口期，机会来时不妨果断一点。'},
  '太阴':{t:'细腻内敛，审美与感受力强，擅积累，外柔内韧。',g:'对细节和美的敏感是天赋，长期积累的事尤其能做出成绩。',w:'习惯把情绪藏起来，找到能倾诉的人，别一个人扛。'},
  '贪狼':{t:'多才多艺，社交手腕灵活，欲望与好奇心强，学习力惊人。',g:'兴趣广、上手快，人和场合都能迅速适应，机会总比别人多。',w:'什么都想要容易分心，选定一个方向深耕会走得更远。'},
  '巨门':{t:'善思辨、口才好，洞察力强，适合靠专业与表达立足。',g:'能把复杂的事讲明白，靠嘴和脑吃饭是你的路子。',w:'疑心重时容易把话说重，表达前多给对方一点信任。'},
  '天相':{t:'忠厚实在，重承诺讲信义，善于协调辅佐，是值得信赖的伙伴。',g:'你是天生的二把手和协调者，能让团队运转得更顺。',w:'太顾及他人感受会让自己为难，学会适度拒绝。'},
  '天梁':{t:'正直有原则，喜助人、重道义，遇事能担责，有长辈缘。',g:'关键时刻靠得住，常能给出中肯建议，是众人的定心丸。',w:'爱操心是双刃剑，先照顾好自己，再去帮别人。'},
  '七杀':{t:'独立果断，敢闯敢拼，抗压能力强，适合开疆拓土的角色。',g:'越是艰难、越是从零开始的事，越能激发你的战斗力。',w:'冲得快容易忽略风险，重大决定前给自己留个缓冲。'},
  '破军':{t:'开创力极强，不破不立，敢推翻重来，是变革的推动者。',g:'破旧立新是你的主场，别人不敢动的局面你敢接。',w:'别为了改变而改变，先想清楚"破完之后要立什么"。'}
};
function traitOf(names){
  const main=names.find(n=>STAR_TRAIT[n]);
  if(main)return {name:main,text:STAR_TRAIT[main].t,strength:STAR_TRAIT[main].g,warn:STAR_TRAIT[main].w};
  return {name:'（命宫无主星）',text:'命宫无十四主星坐守，性格更弹性多元，可借对宫星曜与三方四正综合来看。',strength:'没有固定标签的束缚，你更像一块可塑之材，能随环境调整自己。',warn:'少了主星的锚点，更要靠三方四正的对宫与财官二宫来定方向。'};
}
/* ===== v3 文案库 ===== */
/* 星曜性质关键词（用于流年四宫 / 四化解读，十四主星+常用辅星） */
const STAR_NATURE={
  '紫微':'格局、领导与体面','天机':'谋划、变动与思虑','太阳':'名声、付出与光明',
  '武曲':'财务、执行与决断','天同':'情绪、享受与人缘','廉贞':'感情、规则与才艺',
  '天府':'守成、管理与稳定','太阴':'积累、细腻与财务','贪狼':'欲望、社交与才艺',
  '巨门':'口才、疑虑与专业','天相':'辅佐、协调与信义','天梁':'道义、援助与稳健',
  '七杀':'开创、果断与变动','破军':'破立、变革与开创',
  '左辅':'助力与辅佐','右弼':'助力与人缘','文昌':'文书、考试与表达','文曲':'才艺、口才与情绪',
  '天魁':'贵人与机会','天钺':'贵人与机遇','禄存':'财禄与稳定','擎羊':'冲劲与摩擦',
  '陀罗':'拖延与纠缠','火星':'急躁与冲动','铃星':'隐忍与暗火'
};
function starNature(n){return STAR_NATURE[n]||'机缘与变化'}
/* 四化：禄权科忌的含义 */
const MUTA_BASE={
  lu:{label:'化禄',cls:'muta-lu',mean:'增益与收获',tip:'机会与人缘随之而来，宜顺势争取，把送上门的资源接住'},
  quan:{label:'化权',cls:'muta-quan',mean:'掌控与主导',tip:'话语权提升，但责任与压力同步增加，掌权更要懂得分工'},
  ke:{label:'化科',cls:'muta-ke',mean:'名声与化解',tip:'贵人、文书、口碑助力，遇事易有转圜，适合靠专业立身'},
  ji:{label:'化忌',cls:'muta-ji',mean:'执念与考验',tip:'容易纠结卡关，是需要面对和补课的课题，越逃避越缠绕'}
};
function mutaText(star,typeK){
  const b=MUTA_BASE[typeK];if(!b)return '';
  return `<b>${star}${b.label}</b>　${b.mean}落在「${starNature(star)}」上：${b.tip}。`;
}
/* 流年四宫：核心议题 + 通俗解读 + 行动指引 */
const YEAR_AREA={
  '命宫':{q:'状态与自我',d:'你呈现给世界的样子，也是这一年的整体基调',a:'把状态调对，其余三宫才有发挥的底盘'},
  '财帛':{q:'钱财与收入',d:'钱从哪来、怎么花，财务的进与出',a:'量入为出，机会来时稳稳接住，别贪快'},
  '官禄':{q:'事业与工作',d:'表现机会与方向，职场上的位置感',a:'主动争取能见度，让成果被看见'},
  '夫妻':{q:'感情与关系',d:'单身看机遇、有伴看相处',a:'多倾听少评判，关系的质量在于相处细节'}
};
function yearAreaText(area,stars){
  const meta=YEAR_AREA[area]||{q:'运势',d:'这一年的走向',a:'顺势而为'};
  if(!stars||!stars.length)return `<b>${meta.q}</b>：${meta.d}。此宫无主星坐守，这一块顺其自然、不必刻意强求，${meta.a}。`;
  const parts=stars.map(s=>{
    const n=starNature(s.name);
    const mu=s.mutagen&&MUTA_BASE[s.mutagen]?`，且带${MUTA_BASE[s.mutagen].label}（${MUTA_BASE[s.mutagen].mean}）`:'';
    return `「${s.name}」主${n}${mu}`;
  }).join('；');
  return `<b>${meta.q}</b>：${meta.d}。流年逢${parts}。建议：${meta.a}。`;
}
/* 星曜亮度：庙旺得利陷 */
function brightText(s){
  const b=s.brightness||'';
  if(!b)return '';
  const cls=/庙|旺/.test(b)?'br-miao':/陷/.test(b)?'br-xian':'';
  return `<span class="br-tag ${cls}">${b}</span>`;
}
/* 时辰 → iztro timeIndex（0=早子,1=丑...11=亥,12=晚子） */
function parseTimeIndex(sel){
  if(!sel||sel.value==='')return null;
  return parseInt(sel.value,10);
}
/* 生成真盘数据；失败返回 null，自动降级为轻量算法 */
function buildZiwei(y,m,d,gender,timeIndex){
  try{
    if(typeof iztro==='undefined'||!iztro.astro)return null;
    const dateStr=y+'-'+m+'-'+d;
    const a=iztro.astro.bySolar(dateStr,timeIndex,gender,true,'zh-CN');
    if(!a||!a.palaces||!a.palaces.length)return null;
    const map={};a.palaces.forEach(p=>map[p.name]=p);
    const soul=map['命宫']||a.palaces[0];
    const majors=(soul.majorStars||[]).map(s=>s.name);
    const trait=traitOf(majors);

    /* --- v3 数据提取 --- */
    // 1) 十二宫带亮度与四化标记
    const palaces=PALACE_ORDER.map(n=>{
      const p=map[n];if(!p)return {name:n,stars:'—',detail:[]};
      const ms=(p.majorStars||[]).map(s=>({name:s.name,brightness:s.brightness||'',mutagen:s.mutagen||''}));
      const mn=(p.minorStars||[]).map(s=>s.name);
      return {
        name:n, stars:ms.map(s=>s.name).join(' ')||'—', minor:mn.slice(0,3).join(' '),
        detail:ms.map(s=>`${s.name}${brightText(s)}${s.mutagen?`<span class="br-tag">${MUTA_BASE[s.mutagen]?MUTA_BASE[s.mutagen].label:s.mutagen}</span>`:''}`).join(' ')
      };
    });
    // 2) 命主 / 身主 星
    const soulStar=a.soul||'—', bodyStar=a.body||'—';
    const bodyBranch=a.earthlyBranchOfBodyPalace||'—';
    const bodyPalace=a.palaces.find(p=>p.isBodyPalace);
    const bodyPalaceName=bodyPalace?bodyPalace.name:'—';
    // 3) 三方四正（命宫 + 对宫迁移 + 财帛 + 官禄）
    let tri=null;
    try{
      const sp=a.surroundedPalaces('命宫');
      tri={target:sp.target?{name:sp.target.name,stars:(sp.target.majorStars||[]).map(s=>s.name)}:null,
           opposite:sp.opposite?{name:sp.opposite.name,stars:(sp.opposite.majorStars||[]).map(s=>s.name)}:null,
           wealth:sp.wealth?{name:sp.wealth.name,stars:(sp.wealth.majorStars||[]).map(s=>s.name)}:null,
           career:sp.career?{name:sp.career.name,stars:(sp.career.majorStars||[]).map(s=>s.name)}:null};
    }catch(e){tri=null}
    // 4) 四化飞星（流年 + 大限）
    let muta=null;
    try{
      const h=a.horoscope();
      const ym=h.yearly.mutagen||[], dm=h.decadal.mutagen||[];
      const keys=['lu','quan','ke','ji'];
      muta={
        yearStem:(h.yearly.heavenlyStem||'')+(h.yearly.earthlyBranch||''),
        decaStem:(h.decadal.heavenlyStem||'')+(h.decadal.earthlyBranch||''),
        year:keys.map((k,i)=>ym[i]?{star:ym[i],type:k}:null).filter(Boolean),
        deca:keys.map((k,i)=>dm[i]?{star:dm[i],type:k}:null).filter(Boolean)
      };
    }catch(e){muta=null}
    // 5) 流年四宫（今年运势）
    let year=null;
    try{
      const d=new Date();
      const dateStr=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
      const h=a.horoscope(dateStr);
      const pickArea=n=>{
        const p=h.palace(n,'yearly');
        /* p.name 是本命宫名（该位置在先天盘里的名字），
           请求的 n 才是流年宫名，标签必须用 n，否则会把「流年命宫」错标成「迁移」 */
        return p?{name:n,origin:p.name,stars:(p.majorStars||[]).map(s=>({name:s.name,mutagen:s.mutagen||''}))}:{name:n,origin:'',stars:[]};
      };
      year={gan:(h.yearly.heavenlyStem||'')+(h.yearly.earthlyBranch||''),
            age:(h.age&&h.age.nominalAge)||0,
            areas:['命宫','财帛','官禄','夫妻'].map(pickArea)};
    }catch(e){year=null}

    return {
      chineseDate:a.chineseDate, time:a.time, zodiac:a.zodiac, sign:a.sign,
      five:a.fiveElementsClass, lunar:a.lunarDate,
      palaces, soulStars:majors.join('、')||'无主星', trait,
      soulStar, bodyStar, bodyBranch, bodyPalaceName, tri, muta, year
    };
  }catch(e){return null}
}
function calcZodiac(m,d){return d<ZOD_RANGE[m-1][1]?(m+8)%12:(m+9)%12}   // 返回 ZOD 索引
function calcShengxiao(y){return SHENGXIAO[((y-4)%12+12)%12]}            // 4年为鼠年
function calcLife(y,m,d){let n=y+m+d;while(n>9)n=String(n).split('').reduce((a,b)=>a+ +b,0);return n}
function calcBaziWuxing(y){const gan=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'][(y-4)%10];
  return ({甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'})[gan]}

(function(){
  const y=document.getElementById('meYear'),m=document.getElementById('meMonth'),d=document.getElementById('meDay');
  const cur=new Date();
  for(let i=cur.getFullYear();i>=1940;i--)y.add(new Option(i+'年',i));
  for(let i=1;i<=12;i++)m.add(new Option(i+'月',i));
  for(let i=1;i<=31;i++)d.add(new Option(i+'日',i));
  y.value=1995;m.value=6;d.value=15;
  const hour=document.getElementById('meHour');
  CHINESE_HOURS.forEach((h,i)=>hour.add(new Option(h,i)));
  hour.value='';  // 默认留空=不用真盘
  document.getElementById('meOptToggle').onclick=()=>{
    const box=document.getElementById('meOptBox');
    box.classList.toggle('on');
    document.getElementById('meOptToggle').textContent=box.classList.contains('on')
      ?'✦ 收起进阶选项 ▴':'✦ 进阶：补全时辰与性别，解锁紫微真盘 ▾';
  };
  const saved=localStorage.getItem('mf_birth');
  if(saved){const p=saved.split('-');y.value=p[0];m.value=+p[1];d.value=+p[2]}
  const sg=localStorage.getItem('mf_gender'),sh=localStorage.getItem('mf_hour');
  if(sg){document.getElementById('meGender').value=sg}
  if(sh!==null&&sh!==''){document.getElementById('meHour').value=sh}
  if(saved)genMe();
})();

function genMe(){
  const yy=+document.getElementById('meYear').value,
        mm=+document.getElementById('meMonth').value,
        dd=+document.getElementById('meDay').value;
  const key=yy+'-'+String(mm).padStart(2,'0')+'-'+String(dd).padStart(2,'0');
  localStorage.setItem('mf_birth',key);
  const r=mulberry32(hashStr(key+'-me-'+todayKey()));
  const zi=calcZodiac(mm,dd),z=ZOD[zi],sx=calcShengxiao(yy),life=calcLife(yy,mm,dd);
  const wx=calcBaziWuxing(yy),w=WUXING[wx];
  const dims=DIMN.map(()=>2+Math.floor(r()*4));
  meData={key,zod:z[1],sign:z[0],shengxiao:sx,life,wx,zodText:'',ziwei:null,dims};

  /* --- 进阶：补全时辰+性别 → 尝试 iztro 真盘 --- */
  const gender=document.getElementById('meGender').value;
  const ti=parseTimeIndex(document.getElementById('meHour'));
  localStorage.setItem('mf_gender',gender);
  localStorage.setItem('mf_hour',ti===null?'':String(ti));
  const zw=ti===null?null:buildZiwei(yy,mm,dd,gender,ti);
  const wrapEl=document.getElementById('ziweiWrap');
  if(zw){
    meData.ziwei=zw;
    wrapEl.classList.add('on');
    document.getElementById('baziLine').textContent=zw.chineseDate;
    document.getElementById('baziMeta').innerHTML=zw.lunar+' · '+zw.time+' · '+zw.zodiac+' · '+zw.sign+' · '+zw.five;
    document.getElementById('ziweiGrid').innerHTML=zw.palaces.map(p=>
      `<div class="zg${p.name==='命宫'?' soul':''}"><span class="pn">${p.name}</span>`+
      `<div class="st">${p.detail||p.stars}</div>${p.minor?`<div class="bd">${p.minor}</div>`:''}</div>`).join('');
    document.getElementById('soulRead').innerHTML=
      `<b>命宫主星　</b>${zw.soulStars}<br>`+
      `<b>性格底色　</b>${zw.trait.text}<br>`+
      `<b>天赋优势　</b>${zw.trait.strength}<br>`+
      `<b>值得留意　</b>${zw.trait.warn}`;

    /* --- v3 命盘深度 --- */
    const brightCount=zw.palaces.filter(p=>/庙|旺/.test(p.stars)).length;
    document.getElementById('depBody').innerHTML=
      `<b>命主星　</b>${zw.soulStar}　<b>身主星　</b>${zw.bodyStar}<br>`+
      `<b>身宫　　</b>落在「${zw.bodyPalaceName}」（${zw.bodyBranch}宫）——代表后天环境与外在表现，与命宫的内在本性互为表里。`;
    if(zw.tri){
      const t=zw.tri;
      const TRI_ROLE={'命宫':'内核 · 你是谁','迁移':'外在 · 你呈现的样子','财帛':'资源 · 你如何取财','官禄':'事业 · 你如何立身'};
      const fmt=o=>{
        if(!o)return '<div class="tri-item">—</div>';
        const role=TRI_ROLE[o.name]||'';
        const stars=o.stars.length?o.stars.map(n=>`${n}（${starNature(n).split('、')[0]}）`).join('、'):'无主星坐守';
        return `<div class="tri-item"><b>${o.name}${role?' · '+role:''}</b>${stars}</div>`;
      };
      document.getElementById('depSoul').innerHTML=
        `<b>三方四正</b>　以命宫为核心，连着对宫（迁移）、财帛、官禄一起看，才是完整的性格格局——单看命宫只说了一半。`;
      document.getElementById('triGrid').innerHTML=
        fmt(t.target)+fmt(t.opposite)+fmt(t.wealth)+fmt(t.career);
    }else{
      document.getElementById('depSoul').innerHTML='<b>三方四正</b>　暂不可用';
      document.getElementById('triGrid').innerHTML='';
    }

    /* --- v3 四化飞星 --- */
    if(zw.muta){
      const my=zw.muta.year.map(x=>`<div class="muta-row"><span class="muta-chip ${MUTA_BASE[x.type].cls}">${MUTA_BASE[x.type].label}</span><span class="muta-txt">${mutaText(x.star,x.type)}</span></div>`).join('');
      document.getElementById('mutaYear').innerHTML=
        `<div class="yr-head" style="text-align:left;margin-bottom:8px">${zw.muta.yearStem} 年 · 流年四化</div>${my}`;
      const md=zw.muta.deca.map(x=>`<div class="muta-row"><span class="muta-chip ${MUTA_BASE[x.type].cls}">${MUTA_BASE[x.type].label}</span><span class="muta-txt"><b>${x.star}</b>　${MUTA_BASE[x.type].mean}</span></div>`).join('');
      document.getElementById('mutaDecadal').innerHTML=
        `<div class="yr-head" style="text-align:left;margin:0 0 10px">大限 ${zw.muta.decaStem} · 十年主旋律</div>${md}`+
        `<div class="v3-sub" style="margin-top:10px;text-align:left">大限管十年，是这一阶段的主旋律；流年管当年，是在这个基调上的起伏。两者合看，才知用力方向。</div>`;
    }else{
      document.getElementById('mutaYear').innerHTML='<div class="v3-sub">四化数据暂不可用</div>';
      document.getElementById('mutaDecadal').innerHTML='';
    }

    /* --- v3 流年运势 --- */
    if(zw.year){
      document.getElementById('yrHead').innerHTML=`<b>${zw.year.gan} 年</b> · 虚岁 ${zw.year.age} · 流年四宫速览`;
      document.getElementById('yrGrid').innerHTML=zw.year.areas.map(a=>{
        const body=yearAreaText(a.name,a.stars).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
        const sub=(a.origin&&a.origin!==a.name)?`<span class="yn-sub">本命${a.origin}</span>`:'';
        return `<div class="yr-item"><div class="yn">流年${a.name}${sub}</div><div class="yt">${body}</div></div>`;
      }).join('');
      document.getElementById('yrTip').textContent='注：流年以立春为界，此处按当前日期推算；星曜亮度与四化已计入，仅供娱乐参考。';
    }else{
      document.getElementById('yrHead').textContent='流年数据暂不可用';
      document.getElementById('yrGrid').innerHTML='';
      document.getElementById('yrTip').textContent='';
    }

    /* iztro 的 zodiac 就是生肖（与上方 sx 重复），这里应显示星座 sign */
    document.getElementById('meMeta').innerHTML=yy+'年出生 · '+sx+'年 · '+zw.sign+
      ' <span class="mode-tag">紫微真盘</span>';
    document.getElementById('meWxDesc').textContent=w.d+' 紫微命宫为「'+zw.trait.name+'」，下方四维运势结合本命五行推演。';
  }else{
    wrapEl.classList.remove('on');
    document.getElementById('meMeta').textContent=yy+'年出生 · '+sx+'年 · '+wx+'命'+(ti===null?'':'（时辰待补）');
    document.getElementById('meWxDesc').textContent=w.d+' 下方四维运势已结合你的本命五行推演。';
  }

  document.getElementById('meSign').textContent=z[0];
  document.getElementById('meZod').textContent=z[1];
  document.getElementById('meLife').textContent=life;
  document.getElementById('meLifeTip').textContent='生命数字 '+life+' · '+LIFE_TIP[life];
  const orbEl=document.getElementById('meWxOrb');
  orbEl.style.color=w.c;orbEl.innerHTML=w.g+'<small>本命五行</small>';
  document.getElementById('meWxName').textContent='本命属'+wx+' · '+wx+'行当令';
  document.getElementById('meDims').innerHTML=DIMN.map((n,i)=>`<div class="dim"><div class="dim-n">${n}</div><div class="stars-row">${starStr(dims[i])}</div></div>`).join('');
  document.getElementById('meYi').textContent=pick(r,YI)+' · '+pick(r,YI);
  document.getElementById('meJi').textContent=pick(r,JI)+' · '+pick(r,JI);
  const sign=pick(r,SIGN);
  meData.zodText=sign;
  document.getElementById('meSignTxt').textContent='【专属签】 '+sign;
  document.getElementById('meResult').style.display='block';
  document.getElementById('meShare').style.display='block';

  /* 生成后折叠输入表单，改为一行摘要——避免结果被表单顶到屏幕外 */
  const hourSel=document.getElementById('meHour');
  const hourTxt=hourSel.selectedIndex>=0?((hourSel.options[hourSel.selectedIndex].text||'').split(/\s+/)[0]):'';
  document.getElementById('meSumTxt').textContent=
    key+' · '+gender+' · '+(ti===null?'仅生日':hourTxt);
  document.getElementById('meForm').style.display='none';
  document.getElementById('meSummary').style.display='flex';
}
document.getElementById('meGen').onclick=genMe;
document.getElementById('meEdit').onclick=()=>{
  document.getElementById('meSummary').style.display='none';
  document.getElementById('meForm').style.display='block';
  document.getElementById('p-me').scrollIntoView({block:'start',behavior:'smooth'});
};
