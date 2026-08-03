// ===== 作物定义 =====
const CROPS=[
  {id:'carrot',emoji:'🥕',name:'胡萝卜',reward:'🐰',rewardName:'兔子'},
  {id:'tomato',emoji:'🍅',name:'番茄',reward:'🔥',rewardName:'火焰'},
  {id:'corn',emoji:'🌽',name:'玉米',reward:'🍿',rewardName:'爆米花'},
  {id:'onion',emoji:'🧅',name:'洋葱',reward:'🛡️',rewardName:'护盾'},
  {id:'pepper',emoji:'🌶️',name:'辣椒',reward:'💣',rewardName:'炸弹'},
  {id:'pumpkin',emoji:'🎃',name:'南瓜',reward:'🏮',rewardName:'灯笼'},
  {id:'potato',emoji:'🥔',name:'土豆',reward:'🔀',rewardName:'洗牌'},
  {id:'strawberry',emoji:'🍓',name:'草莓',reward:'✨',rewardName:'闪光'},
  {id:'eggplant',emoji:'🍆',name:'茄子',reward:'➕',rewardName:'加步'},
  {id:'watermelon',emoji:'🍉',name:'西瓜',reward:'💥',rewardName:'爆裂'},
  {id:'cabbage',emoji:'🥬',name:'白菜',reward:'💡',rewardName:'灵感'},
  {id:'grape',emoji:'🍇',name:'葡萄',reward:'⏸️',rewardName:'暂停'},
  {id:'cucumber',emoji:'🥒',name:'黄瓜',reward:'👀',rewardName:'窥探'},
  {id:'mushroom',emoji:'🍄',name:'蘑菇',reward:'🌀',rewardName:'迷雾'},
  {id:'garlic',emoji:'🧄',name:'大蒜',reward:'🛡️',rewardName:'蒜盾'},
  {id:'peach',emoji:'🍑',name:'桃子',reward:'💫',rewardName:'桃运'},
  {id:'lemon',emoji:'🍋',name:'柠檬',reward:'⚡',rewardName:'提神'},
  {id:'radish',emoji:'🌱',name:'萝卜',reward:'🔎',rewardName:'寻踪'},
];

// ===== 卡牌图片映射 =====
const CARD_IMG_MAP={
  carrot:'img/vag/crop_carrot.webp',
  tomato:'img/vag/crop_tomato.webp',
  corn:'img/vag/crop_corn.webp',
  onion:'img/vag/crop_onion.webp',
  pepper:'img/vag/crop_pepper.webp',
  pumpkin:'img/vag/crop_pumpkin.webp',
  potato:'img/vag/crop_potato.webp',
  strawberry:'img/vag/crop_strawberry.webp',
  eggplant:'img/vag/crop_eggplant.webp',
  watermelon:'img/vag/crop_watermelon.webp',
  cabbage:'img/vag/crop_cabbage.webp',
  grape:'img/vag/crop_grape.webp',
  cucumber:'img/vag/crop_cucumber.webp',
  mushroom:'img/vag/crop_mushroom.webp',
  garlic:'img/vag/crop_garlic.webp',
  peach:'img/vag/crop_peach.webp',
  lemon:'img/vag/crop_lemon.webp',
  radish:'img/vag/crop_radish.webp'
};
const SPECIAL_IMG_MAP={
  rainbow:'img/rainbow.svg',locked:'img/locked.svg',frozen:'img/frozen.svg',ghost:'img/ghost.svg',
  timer:'img/timer.svg',mine:'img/mine.svg',
  flip:'img/flip.svg',seed:'img/seed.svg',chain:'img/chain.svg',pest:'img/pest.svg'
};

// ===== 四季皮肤（农场农时） =====
const SKINS={
  spring:{id:'spring',name:'春 · 苗圃',motif:'新芽菜畦',unlockAt:0,cardBack:'img/vag/cardback_spring.webp',bg:'img/bg/bg_spring.webp',accent:'#7CB342'},
  summer:{id:'summer',name:'夏 · 菜垄',motif:'烈日田垄',unlockAt:8,cardBack:'img/vag/cardback_summer.webp',bg:'img/bg/bg_summer.webp',accent:'#26A69A'},
  autumn:{id:'autumn',name:'秋 · 丰收',motif:'麦田菜筐',unlockAt:16,cardBack:'img/vag/cardback_autumn.webp',bg:'img/bg/bg_autumn.webp',accent:'#EF6C00'},
  winter:{id:'winter',name:'冬 · 温室',motif:'暖棚冬藏',unlockAt:24,cardBack:'img/vag/cardback_winter.webp',bg:'img/bg/bg_winter.webp',accent:'#607D8B'},
};
const SKIN_ORDER=['spring','summer','autumn','winter'];

/** 土垄 / 菜畦 */
function _skinSoilBed(x,y,w,h){
  return `<g transform="translate(${x} ${y})">
    <ellipse cx="${w/2}" cy="${h*0.7}" rx="${w*0.48}" ry="${h*0.28}" fill="#6D4C41" opacity=".55"/>
    <path d="M0 ${h*0.55} Q${w*0.25} ${h*0.15},${w*0.5} ${h*0.35} Q${w*0.75} ${h*0.15},${w} ${h*0.55} L${w} ${h} L0 ${h}Z" fill="#8D6E63"/>
    <path d="M${w*0.08} ${h*0.58} Q${w*0.3} ${h*0.32},${w*0.5} ${h*0.48} Q${w*0.7} ${h*0.32},${w*0.92} ${h*0.58}" fill="none" stroke="#A1887F" stroke-width="3" opacity=".7"/>
  </g>`;
}
/** 嫩芽 / 幼苗 */
function _skinSprout(cx,cy,s){
  const sc=s||1;
  return `<g transform="translate(${cx} ${cy}) scale(${sc})">
    <path d="M0 18 C1 6,0 -2,0 -10" fill="none" stroke="#689F38" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M0 -2 C-12 -10,-14 -22,-4 -28 C-2 -18,2 -10,0 -2Z" fill="#8BC34A"/>
    <path d="M0 -2 C12 -8,14 -20,5 -27 C2 -18,-1 -10,0 -2Z" fill="#AED581"/>
  </g>`;
}
/** 胡萝卜露头 */
function _skinCarrotTip(cx,cy,s){
  const sc=s||1;
  return `<g transform="translate(${cx} ${cy}) scale(${sc})">
    <path d="M-6 6 L0 22 L6 6Z" fill="#FF7043"/>
    <path d="M-3 4 C-5 -6,0 -14,2 -16 C4 -10,5 -2,3 4Z" fill="#8BC34A"/>
    <path d="M1 4 C3 -4,8 -10,10 -12 C8 -6,5 0,3 4Z" fill="#9CCC65"/>
  </g>`;
}
/** 简易稻草人 */
function _skinScarecrow(cx,cy,s){
  const sc=s||1;
  return `<g class="skin-scarecrow" transform="translate(${cx} ${cy}) scale(${sc})">
    <path d="M0 78 L0 18" stroke="#6D4C41" stroke-width="5" stroke-linecap="round"/>
    <path d="M-28 32 H28" stroke="#8D6E63" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="8" r="12" fill="#FFCC80"/>
    <rect x="-14" y="-2" width="28" height="8" rx="2" fill="#5D4037"/>
    <path d="M-18 -2 L18 -2 L12 -16 L-12 -16Z" fill="#EF6C00"/>
    <circle cx="-4" cy="8" r="1.6" fill="#5D4037"/><circle cx="4" cy="8" r="1.6" fill="#5D4037"/>
    <path d="M-3 13 Q0 16 3 13" fill="none" stroke="#5D4037" stroke-width="1.4"/>
  </g>`;
}
/** 玉米秆 */
function _skinCorn(cx,cy,s,lean){
  const sc=s||1;
  return `<g transform="translate(${cx} ${cy}) rotate(${lean||0}) scale(${sc})">
    <path d="M0 90 L0 10" stroke="#7CB342" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="0" cy="28" rx="10" ry="22" fill="#F9A825"/>
    <ellipse cx="0" cy="28" rx="7" ry="18" fill="#FFD54F"/>
    <path d="M-12 20 C-22 8,-18 -6,-6 4" fill="#8BC34A"/>
    <path d="M12 22 C22 10,20 -4,7 6" fill="#9CCC65"/>
    <path d="M-4 8 L-10 -8 M0 6 L0 -12 M4 8 L10 -8" stroke="#FFE082" stroke-width="1.6" stroke-linecap="round"/>
  </g>`;
}
/** 番茄藤 */
function _skinTomato(cx,cy,s){
  const sc=s||1;
  return `<g transform="translate(${cx} ${cy}) scale(${sc})">
    <path d="M0 40 C-6 20,-2 0,4 -18" fill="none" stroke="#558B2F" stroke-width="3" stroke-linecap="round"/>
    <circle cx="-8" cy="8" r="9" fill="#EF5350"/>
    <circle cx="10" cy="0" r="8" fill="#E53935"/>
    <circle cx="2" cy="18" r="7" fill="#FF7043"/>
    <path d="M-8 0 C-12 -8,-4 -10,-6 -2" fill="#7CB342"/>
    <path d="M10 -6 C6 -12,14 -12,12 -4" fill="#8BC34A"/>
  </g>`;
}
/** 向日葵 */
function _skinSunflower(cx,cy,s){
  const sc=s||1;
  let g=`<g transform="translate(${cx} ${cy}) scale(${sc})">`;
  g+=`<path d="M0 55 L0 12" stroke="#7CB342" stroke-width="3.5" stroke-linecap="round"/>`;
  for(let i=0;i<12;i++){
    g+=`<ellipse cx="0" cy="-22" rx="5" ry="12" fill="#FFD54F" transform="rotate(${i*30})" opacity=".95"/>`;
  }
  g+=`<circle r="11" fill="#6D4C41"/><circle r="8" fill="#8D6E63"/>`;
  return g+'</g>';
}
/** 南瓜 */
function _skinPumpkin(cx,cy,s){
  const sc=s||1;
  return `<g transform="translate(${cx} ${cy}) scale(${sc})">
    <ellipse cx="-10" cy="6" rx="16" ry="14" fill="#EF6C00"/>
    <ellipse cx="10" cy="6" rx="16" ry="14" fill="#F57C00"/>
    <ellipse cx="0" cy="4" rx="14" ry="15" fill="#FF9800"/>
    <path d="M0 -10 C4 -22,12 -18,10 -8" fill="none" stroke="#689F38" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="-2" cy="-8" rx="3" ry="4" fill="#8BC34A"/>
  </g>`;
}
/** 木筐 */
function _skinCrate(cx,cy,s){
  const sc=s||1;
  return `<g transform="translate(${cx} ${cy}) scale(${sc})">
    <rect x="-32" y="0" width="64" height="34" rx="4" fill="#8D6E63"/>
    <rect x="-28" y="4" width="56" height="10" rx="2" fill="#A1887F"/>
    <rect x="-28" y="18" width="56" height="10" rx="2" fill="#A1887F"/>
    <path d="M-32 0 L-26 -10 H26 L32 0" fill="#6D4C41"/>
  </g>`;
}
/** 温室小房 */
function _skinGreenhouse(cx,cy,s){
  const sc=s||1;
  return `<g class="skin-greenhouse" transform="translate(${cx} ${cy}) scale(${sc})">
    <path d="M-48 20 L0 -28 L48 20Z" fill="#90A4AE"/>
    <rect x="-42" y="20" width="84" height="48" rx="4" fill="#B0BEC5"/>
    <rect x="-34" y="28" width="68" height="28" rx="3" fill="#E3F2FD" opacity=".9"/>
    <path d="M-34 42 H34" stroke="#90A4AE" stroke-width="2"/>
    <path d="M0 28 V56" stroke="#90A4AE" stroke-width="2"/>
    <rect x="-6" y="48" width="12" height="20" fill="#78909C"/>
    <ellipse cx="-18" cy="40" rx="6" ry="5" fill="#66BB6A"/>
    <ellipse cx="0" cy="42" rx="5" ry="4" fill="#FF7043"/>
    <ellipse cx="16" cy="40" rx="6" ry="5" fill="#FFA726"/>
  </g>`;
}
/** 麦穗 */
function _skinWheatEar(cx,cy,scale,lean){
  const s=scale||1;
  let g=`<g class="skin-wheat-ear" transform="translate(${cx} ${cy}) rotate(${lean||0}) scale(${s})">`;
  g+=`<path d="M0 90 C1 55,0 25,0 0" fill="none" stroke="#C79100" stroke-width="2.2" stroke-linecap="round"/>`;
  for(let i=0;i<9;i++){
    const y=8+i*7.2;
    const w=5.5-i*0.15;
    g+=`<ellipse cx="${-w}" cy="${y}" rx="4.2" ry="2.6" fill="#FFD54F" transform="rotate(-28 ${-w} ${y})"/>`;
    g+=`<ellipse cx="${w}" cy="${y}" rx="4.2" ry="2.6" fill="#FFCA28" transform="rotate(28 ${w} ${y})"/>`;
    g+=`<ellipse cx="0" cy="${y-1}" rx="3.2" ry="2.2" fill="#FFE082"/>`;
    g+=`<path d="M${-w} ${y} L${-w-5} ${y-6}" stroke="#FFECB3" stroke-width="1" stroke-linecap="round" opacity=".85"/>`;
    g+=`<path d="M${w} ${y} L${w+5} ${y-6}" stroke="#FFECB3" stroke-width="1" stroke-linecap="round" opacity=".85"/>`;
  }
  g+=`<ellipse cx="0" cy="4" rx="2.5" ry="4" fill="#FFECB3"/>`;
  g+=`<path d="M0 0 L0 -10" stroke="#FFF8E1" stroke-width="1.2" stroke-linecap="round"/>`;
  return g+'</g>';
}

/** 局内大尺寸主题装饰（靠边角，突出农场景物） */
const SKIN_DECOR={
  spring:`
<svg class="skin-hero skin-hero-bl skin-farm-bed" viewBox="0 0 280 170" aria-hidden="true">
  ${_skinSoilBed(10,70,120,70)}
  ${_skinSoilBed(140,80,120,65)}
  ${_skinSprout(40,95,1.1)}
  ${_skinSprout(70,88,1)}
  ${_skinSprout(100,98,.9)}
  ${_skinCarrotTip(175,100,1.15)}
  ${_skinSprout(205,92,1)}
  ${_skinCarrotTip(235,105,1)}
</svg>
<svg class="skin-hero skin-hero-br skin-farm-bed" viewBox="0 0 200 150" aria-hidden="true">
  ${_skinSoilBed(20,55,150,70)}
  ${_skinSprout(55,75,1.2)}
  ${_skinCarrotTip(95,78,1.1)}
  ${_skinSprout(135,72,1)}
</svg>
<svg class="skin-hero skin-hero-tr" viewBox="0 0 160 180" aria-hidden="true">
  ${_skinScarecrow(80,40,1.15)}
</svg>
<svg class="skin-hero skin-hero-tl skin-grass" viewBox="0 0 160 90" aria-hidden="true">
  <path d="M10 90 C20 50,30 30,35 10" fill="none" stroke="#7CB342" stroke-width="4" stroke-linecap="round"/>
  <path d="M40 90 C48 55,55 35,58 15" fill="none" stroke="#8BC34A" stroke-width="4" stroke-linecap="round"/>
  <path d="M70 90 C78 50,82 28,88 8" fill="none" stroke="#7CB342" stroke-width="5" stroke-linecap="round"/>
  <path d="M100 90 C105 55,118 32,125 12" fill="none" stroke="#9CCC65" stroke-width="4" stroke-linecap="round"/>
  ${_skinSprout(130,55,.85)}
</svg>`,
  summer:`
<svg class="skin-hero skin-hero-bl skin-crop-field" viewBox="0 0 300 220" aria-hidden="true">
  <path d="M0 160 H300 V220 H0Z" fill="#5D4037" opacity=".35"/>
  ${_skinCorn(40,40,1.05,-6)}
  ${_skinCorn(90,35,1.15,4)}
  ${_skinCorn(140,45,1,-4)}
  ${_skinCorn(190,38,1.1,8)}
  ${_skinTomato(240,90,1.2)}
  ${_skinTomato(275,105,.95)}
</svg>
<svg class="skin-hero skin-hero-br skin-crop-field" viewBox="0 0 200 180" aria-hidden="true">
  ${_skinSunflower(50,40,1.2)}
  ${_skinSunflower(120,55,1)}
  ${_skinTomato(160,110,1.1)}
  ${_skinCorn(90,70,.85,6)}
</svg>
<svg class="skin-hero skin-hero-tl skin-sun-mark" viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="60" cy="60" r="28" fill="#FFD54F" opacity=".9"/>
  ${[0,45,90,135,180,225,270,315].map(a=>`<path d="M60 12 L66 36 L54 36Z" fill="#FFCA28" transform="rotate(${a} 60 60)"/>`).join('')}
</svg>`,
  autumn:`
<svg class="skin-hero skin-hero-ground" viewBox="0 0 400 140" aria-hidden="true">
  <path d="M0 90 L40 70 L80 95 L120 60 L160 88 L200 55 L240 90 L280 62 L320 85 L360 58 L400 80 L400 140 L0 140Z" fill="#EF6C00" opacity=".22"/>
  <path d="M0 105 L50 85 L100 110 L150 78 L200 108 L250 82 L300 112 L350 88 L400 105 L400 140 L0 140Z" fill="#F9A825" opacity=".2"/>
</svg>
<svg class="skin-hero skin-hero-br skin-wheat-field" viewBox="0 0 200 170" aria-hidden="true">
  ${_skinWheatEar(35,45,1.05,-8)}
  ${_skinWheatEar(70,38,1.15,4)}
  ${_skinWheatEar(105,48,1,-6)}
  ${_skinWheatEar(140,42,1.1,8)}
  ${_skinWheatEar(55,60,.9,10)}
  ${_skinWheatEar(120,58,.95,-12)}
</svg>
<svg class="skin-hero skin-hero-bl skin-harvest" viewBox="0 0 200 160" aria-hidden="true">
  ${_skinCrate(70,95,1.2)}
  ${_skinPumpkin(55,70,1.1)}
  ${_skinPumpkin(105,75,.95)}
  ${_skinCrate(150,110,.85)}
</svg>
<svg class="skin-hero skin-hero-tl" viewBox="0 0 140 140" aria-hidden="true">
  ${_skinPumpkin(70,70,1.35)}
  ${_skinWheatEar(110,20,.7,18)}
</svg>`,
  winter:`
<svg class="skin-hero skin-hero-bl skin-greenhouse-wrap" viewBox="0 0 260 200" aria-hidden="true">
  ${_skinGreenhouse(130,90,1.35)}
  <ellipse cx="60" cy="175" rx="40" ry="10" fill="#ECEFF1" opacity=".85"/>
  <ellipse cx="190" cy="180" rx="50" ry="12" fill="#F5F5F5" opacity=".8"/>
</svg>
<svg class="skin-hero skin-hero-br" viewBox="0 0 180 160" aria-hidden="true">
  ${_skinCrate(70,90,1.1)}
  ${_skinCarrotTip(50,75,1.2)}
  ${_skinCarrotTip(85,70,1)}
  ${_skinPumpkin(130,95,.75)}
  <ellipse cx="90" cy="140" rx="55" ry="12" fill="#ECEFF1" opacity=".75"/>
</svg>
<svg class="skin-hero skin-hero-tr skin-frost" viewBox="0 0 90 90" aria-hidden="true">
  <g stroke="#CFD8DC" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".95">
    <path d="M45 6 V84 M6 45 H84 M18 18 L72 72 M72 18 L18 72"/>
    <path d="M45 18 l-8 -10 M45 18 l8 -10 M45 72 l-8 10 M45 72 l8 10"/>
    <path d="M18 45 l-10 -8 M18 45 l-10 8 M72 45 l10 -8 M72 45 l10 8"/>
  </g>
</svg>
<svg class="skin-hero skin-hero-tl" viewBox="0 0 120 100" aria-hidden="true">
  ${_skinSprout(40,55,.9)}
  ${_skinSprout(75,50,1)}
  <ellipse cx="55" cy="85" rx="40" ry="8" fill="#ECEFF1" opacity=".7"/>
</svg>`
};

function getActiveSkinId(){
  const id=save.skin||'spring';
  return SKINS[id]?id:'spring';
}
function getActiveSkin(){return SKINS[getActiveSkinId()];}
function getCardBackUrl(){return getActiveSkin().cardBack;}
function isSkinUnlocked(id){
  const skin=SKINS[id];
  if(!skin)return false;
  if(save.experienceMode)return true;
  return (save.cleared||0)>=skin.unlockAt;
}
function setSkin(id){
  if(!SKINS[id]||!isSkinUnlocked(id))return false;
  save.skin=id;
  writeSave();
  applySkin();
  return true;
}
function applySkin(){
  const id=getActiveSkinId();
  const gs=$('gameScreen');
  if(gs){
    SKIN_ORDER.forEach(s=>gs.classList.remove('skin-'+s));
    gs.classList.add('skin-'+id);
  }
  // 全屏插画背景已由 CSS 提供，不再注入 SVG 边角装饰 / 光斑
  const mid=document.querySelector('#gameBg .skin-mid');
  if(mid)mid.innerHTML='';
  const sky=document.querySelector('#gameBg .skin-sky');
  const ground=document.querySelector('#gameBg .skin-ground');
  if(ground)ground.innerHTML='';
  if(sky)sky.innerHTML='';
  const fx=$('skinFx');
  if(fx){
    fx.innerHTML='';
    const count=id==='winter'?16:id==='spring'?14:id==='summer'?12:id==='autumn'?14:10;
    for(let i=0;i<count;i++){
      const p=document.createElement('span');
      let variant='';
      if(id==='summer')variant=i%4===0?' sparkle':' leaf';
      else if(id==='spring')variant=' petal';
      else if(id==='autumn')variant=' ginkgo';
      else if(id==='winter')variant=' flake';
      p.className='skin-particle'+variant;
      p.style.left=(3+Math.random()*94)+'%';
      p.style.animationDelay=(Math.random()*7).toFixed(2)+'s';
      const base=id==='summer'?8:id==='winter'?7:id==='autumn'?7:6;
      p.style.animationDuration=(base+Math.random()*5).toFixed(2)+'s';
      p.style.setProperty('--drift',((Math.random()-.5)*(id==='autumn'?140:100)).toFixed(0)+'px');
      if(id==='spring'){
        const sz=20+Math.floor(Math.random()*10);
        // 桃花瓣偏宽圆，不要做成荷花那种细长尖瓣比例
        p.style.width=sz+'px';
        p.style.height=Math.round(sz*1.05)+'px';
        p.style.setProperty('--leaf-rot',(Math.random()*50-25).toFixed(0)+'deg');
        const hue=(Math.random()*10-3).toFixed(0);
        const bright=(0.95+Math.random()*0.1).toFixed(2);
        p.innerHTML='<img class="fx-img" src="img/petal-peach.webp" alt="" draggable="false" style="filter:hue-rotate('+hue+'deg) brightness('+bright+')">';
      }
      if(id==='summer'&&variant===' leaf'){
        const sz=18+Math.floor(Math.random()*12);
        p.style.width=sz+'px';
        p.style.height=sz+'px';
        p.style.setProperty('--leaf-rot',(Math.random()*50-25).toFixed(0)+'deg');
        const hue=(Math.random()*20-8).toFixed(0);
        const bright=(0.92+Math.random()*0.14).toFixed(2);
        p.innerHTML='<img class="fx-img" src="img/leaf-summer.webp" alt="" draggable="false" style="filter:hue-rotate('+hue+'deg) brightness('+bright+')">';
      }
      if(id==='autumn'){
        const sz=20+Math.floor(Math.random()*12);
        p.style.width=sz+'px';
        p.style.height=Math.round(sz*0.95)+'px';
        p.style.setProperty('--leaf-rot',(Math.random()*60-30).toFixed(0)+'deg');
        const hue=(Math.random()*18-6).toFixed(0);
        const bright=(0.92+Math.random()*0.16).toFixed(2);
        p.innerHTML='<img class="fx-img ginkgo-img" src="img/ginkgo-leaf.webp" alt="" draggable="false" style="filter:hue-rotate('+hue+'deg) brightness('+bright+')">';
      }
      if(id==='winter'){
        const sz=(16+Math.random()*14).toFixed(0);
        p.textContent='❄';
        p.style.fontSize=sz+'px';
        p.style.lineHeight='1';
        p.style.width='auto';
        p.style.height='auto';
      }
      fx.appendChild(p);
    }
  }
  document.documentElement.style.setProperty('--skin-accent',getActiveSkin().accent);
}
function renderSkinPicker(){
  const grid=$('skinPicker');
  if(!grid)return;
  grid.innerHTML='';
  const active=getActiveSkinId();
  SKIN_ORDER.forEach(id=>{
    const skin=SKINS[id];
    const unlocked=isSkinUnlocked(id);
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='skin-option'+(id===active?' active':'')+(unlocked?'':' locked');
    btn.innerHTML='<span class="skin-thumb" style="background-image:url(\''+(skin.bg||skin.cardBack)+'\')"></span>'
      +'<span class="skin-opt-name">'+skin.name+'</span>'
      +(unlocked?'':'<span class="skin-lock">通关第'+skin.unlockAt+'关</span>');
    btn.addEventListener('click',()=>{
      sfxClick();
      if(!unlocked){
        showFloatAt('🔒 通关第 '+skin.unlockAt+' 关解锁',$('settingsModal')||$('homeScreen'));
        return;
      }
      setSkin(id);
      renderSkinPicker();
      const tip=$('skinPickerTip');
      if(tip)tip.textContent='当前：'+skin.name+' · '+skin.motif;
    });
    grid.appendChild(btn);
  });
  const tip=$('skinPickerTip');
  if(tip){
    const skin=getActiveSkin();
    tip.textContent='当前：'+skin.name+' · '+skin.motif;
  }
}

let cardImagesLoaded=false;
const cardImageCache={};
function preloadCardImages(){
  const allImgs=[
    ...Object.values(CARD_IMG_MAP),
    ...Object.values(SPECIAL_IMG_MAP),
    ...SKIN_ORDER.map(id=>SKINS[id].cardBack),
    ...SKIN_ORDER.map(id=>SKINS[id].bg).filter(Boolean),
    'img/ginkgo-leaf.webp',
    'img/petal-peach.webp',
    'img/leaf-summer.webp',
  ];
  let loaded=0;
  allImgs.forEach(src=>{
    const img=new Image();
    img.onload=()=>{loaded++;if(loaded>=allImgs.length)cardImagesLoaded=true;};
    img.onerror=()=>{loaded++;if(loaded>=allImgs.length)cardImagesLoaded=true;};
    img.src=src;
    cardImageCache[src]=img;
  });
}
function cropImgTag(cropId,extraClass){
  const crop=CROPS.find(c=>c.id===cropId);
  const cls=extraClass?'card-img '+extraClass:'card-img';
  const src=CARD_IMG_MAP[cropId];
  const emoji=crop?crop.emoji:'?';
  if(!src)return '<span class="'+cls+' emoji-fallback">'+emoji+'</span>';
  const onerr="this.onerror=null;this.replaceWith(Object.assign(document.createElement('span'),{className:'"+cls+" emoji-fallback',textContent:'"+emoji+"'}))";
  return '<img class="'+cls+'" src="'+src+'" alt="'+(crop?crop.name:cropId)+'" onerror="'+onerr+'">';
}
function specialImgTag(type){return cardImagesLoaded?`<img class='card-img special-img' src='${SPECIAL_IMG_MAP[type]}' alt='${type}'>`:'';}
function applyNormalCardBack(el){
  if(!el)return;
  const backEl=el.querySelector('.card-back');
  if(!backEl)return;
  backEl.querySelectorAll('.special-icon,.snowflake-center,.hint-emoji').forEach(n=>n.remove());
  backEl.style.backgroundImage='url("'+getCardBackUrl()+'")';
  backEl.classList.add('has-bg');
}
// cardBackImgTag removed - card back rendered via CSS background-image


// ===== 特殊卡牌定义 =====
const SPECIAL_TYPES=['rainbow','locked','frozen','ghost','timer','flip','seed','chain','pest'];
const SPECIAL_ICONS={rainbow:'🌈',locked:'🔒',frozen:'❄️',ghost:'👻',timer:'⏰',mine:'💣',flip:'🔄',seed:'🌱',chain:'🔗',pest:'🐛'};


// 关卡数据见 js/levels.js

// 道具解锁关卡（值为「第 N 关通关后解锁」，对应 cleared >= N-1）
const ITEM_UNLOCKS={3:'carrot',6:'tomato',10:'corn',15:'onion',20:'pepper',25:'pumpkin',28:'potato',32:'strawberry',36:'eggplant',40:'watermelon',44:'cabbage',48:'grape',50:'cucumber',52:'mushroom',54:'garlic',56:'peach',58:'lemon',60:'radish'};

// ===== 体力 & 商城 =====
const STAMINA_MAX=5;
const STAMINA_REGEN_MS=30*60*1000; // 30分钟恢复1点
const STAMINA_COST=1;
const AD_EXTRA_MOVES=5;
const AD_FREE_COINS=40;
const AD_CONTINUE_PER_LEVEL=2; // 同一关失败后最多看广告续关次数
const SHOP_ITEMS=[
  {id:'stamina1',icon:'⚡',name:'体力 +1',desc:'立即恢复1点体力',price:50,action:'stamina1',category:'supply'},
  {id:'staminaFull',icon:'⚡',name:'体力全满',desc:'恢复全部体力',price:100,action:'staminaFull',category:'supply'},
  {id:'hints5',icon:'💡',name:'提示 x5',desc:'每关额外+5次提示（永久）',price:40,action:'hints5',category:'supply'},
  {id:'item_carrot',icon:'🐰',name:'兔子',desc:'随机翻开5张牌3秒',price:60,action:'buyItem',cropId:'carrot',category:'item'},
  {id:'item_tomato',icon:'🔥',name:'火焰',desc:'自动消除一组相同牌',price:80,action:'buyItem',cropId:'tomato',category:'item'},
  {id:'item_corn',icon:'🍿',name:'爆米花',desc:'立即增加5步',price:50,action:'buyItem',cropId:'corn',category:'item'},
  {id:'item_onion',icon:'🛡️',name:'护盾',desc:'抵消下一次匹配失败',price:70,action:'buyItem',cropId:'onion',category:'item'},
  {id:'item_pepper',icon:'💣',name:'炸弹',desc:'全部翻开3秒',price:100,action:'buyItem',cropId:'pepper',category:'item'},
  {id:'item_pumpkin',icon:'🏮',name:'灯笼',desc:'自动消除一组相同牌',price:90,action:'buyItem',cropId:'pumpkin',category:'item'},
  {id:'item_potato',icon:'🔀',name:'洗牌',desc:'打乱所有未翻开牌的位置',price:70,action:'buyItem',cropId:'potato',category:'item'},
  {id:'item_strawberry',icon:'✨',name:'闪光',desc:'随机翻开3张牌2秒',price:55,action:'buyItem',cropId:'strawberry',category:'item'},
  {id:'item_eggplant',icon:'➕',name:'加步',desc:'立即增加3步',price:45,action:'buyItem',cropId:'eggplant',category:'item'},
  {id:'item_watermelon',icon:'💥',name:'爆裂',desc:'自动消除一组相同牌',price:85,action:'buyItem',cropId:'watermelon',category:'item'},
  {id:'item_cabbage',icon:'💡',name:'灵感',desc:'本关额外获得2次提示',price:50,action:'buyItem',cropId:'cabbage',category:'item'},
  {id:'item_grape',icon:'⏸️',name:'暂停',desc:'暂停所有定时卡5秒',price:75,action:'buyItem',cropId:'grape',category:'item'},
  {id:'item_cucumber',icon:'👀',name:'窥探',desc:'随机翻开4张牌2.5秒',price:55,action:'buyItem',cropId:'cucumber',category:'item'},
  {id:'item_mushroom',icon:'🌀',name:'迷雾',desc:'打乱所有未翻开牌的位置',price:65,action:'buyItem',cropId:'mushroom',category:'item'},
  {id:'item_garlic',icon:'🛡️',name:'蒜盾',desc:'抵消下一次匹配失败',price:70,action:'buyItem',cropId:'garlic',category:'item'},
  {id:'item_peach',icon:'💫',name:'桃运',desc:'自动消除一组相同牌',price:85,action:'buyItem',cropId:'peach',category:'item'},
  {id:'item_lemon',icon:'⚡',name:'提神',desc:'立即增加4步',price:55,action:'buyItem',cropId:'lemon',category:'item'},
  {id:'item_radish',icon:'🔎',name:'寻踪',desc:'随机翻开6张牌2.5秒',price:70,action:'buyItem',cropId:'radish',category:'item'},
];
const HINT_BONUS_MAX=20;

function isItemUnlocked(cropId){
  for(const k in ITEM_UNLOCKS){
    if(ITEM_UNLOCKS[k]===cropId)return save.cleared>=parseInt(k)-1;
  }
  return false;
}
function getItemUnlockLevel(cropId){
  for(const k in ITEM_UNLOCKS){
    if(ITEM_UNLOCKS[k]===cropId)return parseInt(k);
  }
  return 999;
}
function getTotalInventory(){
  let n=0;
  if(!save.inventory)return 0;
  for(const k in save.inventory)n+=save.inventory[k]||0;
  return n;
}
function ensureInventory(){
  if(!save.inventory)save.inventory={};
  CROPS.forEach(c=>{if(save.inventory[c.id]==null)save.inventory[c.id]=0});
}

// ===== 音频系统 v2 =====
let audioCtx=null,bgmGain=null,sfxGain=null,bgmTimer=null;
let musicOn=true,sfxOn=true;
const PENT=[261.63,293.66,329.63,392.00,440.00,523.25,587.33,659.25];
const BGM_VOL=0.34;
const SFX_VOL=0.55;

function initAudio(){
  try{
    if(!audioCtx){
      audioCtx=new(window.AudioContext||window.webkitAudioContext)();
      bgmGain=audioCtx.createGain();
      bgmGain.connect(audioCtx.destination);
      sfxGain=audioCtx.createGain();
      sfxGain.connect(audioCtx.destination);
    }
    if(bgmGain)bgmGain.gain.value=BGM_VOL;
    if(sfxGain)sfxGain.gain.value=SFX_VOL;
  }catch(e){}
}

// --- 底层工具 ---
function playNote(freq,dur,type,vol,delay){
  if(!audioCtx||!sfxOn)return;
  try{
    const t=audioCtx.currentTime+(delay||0);
    const o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type=type||'sine';o.frequency.value=freq;
    g.gain.setValueAtTime(0.001,t);
    g.gain.linearRampToValueAtTime(vol||.12,t+0.008);
    g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.connect(g);g.connect(sfxGain);o.start(t);o.stop(t+dur+0.01);
  }catch(e){}
}
function playNoise(dur,vol,delay){
  if(!audioCtx||!sfxOn)return;
  try{
    const t=audioCtx.currentTime+(delay||0);
    const len=audioCtx.sampleRate*dur;
    const buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate);
    const d=buf.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2);
    const src=audioCtx.createBufferSource();src.buffer=buf;
    const g=audioCtx.createGain();g.gain.value=vol||.05;
    const flt=audioCtx.createBiquadFilter();flt.type='highpass';flt.frequency.value=2000;
    src.connect(flt);flt.connect(g);g.connect(sfxGain);src.start(t);
  }catch(e){}
}
function sweep(f1,f2,dur,type,vol,delay){
  if(!audioCtx||!sfxOn)return;
  try{
    const t=audioCtx.currentTime+(delay||0);
    const o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type=type||'sine';
    o.frequency.setValueAtTime(f1,t);
    o.frequency.exponentialRampToValueAtTime(f2,t+dur*0.6);
    g.gain.setValueAtTime(0.001,t);
    g.gain.linearRampToValueAtTime(vol||.1,t+0.008);
    g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.connect(g);g.connect(sfxGain);o.start(t);o.stop(t+dur+0.01);
  }catch(e){}
}
function chord(freqs,dur,type,vol,delay){
  freqs.forEach(f=>playNote(f,dur,type,vol/(freqs.length*0.7),delay));
}

// --- 音效 ---
function sfxFlip(){
  playNoise(0.04,.1);
  sweep(900,350,.1,'sine',.14);
  playNote(520,.06,'sine',.1,0.02);
}
function sfxMatch(){
  chord([523,659,784],.35,'sine',.2);
  playNote(1047,.3,'sine',.1,0.05);
  sweep(400,1200,.25,'sine',.08,0.08);
  playNoise(0.03,.06,0.02);
}
function sfxWrong(){
  playNote(220,.18,'sawtooth',.12);
  playNote(185,.22,'sawtooth',.09,0.06);
  sweep(300,80,.25,'square',.06,0.08);
}
function sfxWin(){
  [523,659,784].forEach((f,i)=>playNote(f,.5,'sine',.14,i*0.06));
  setTimeout(()=>{
    chord([784,988,1175],.6,'sine',.16);
    playNote(1568,.4,'sine',.08);
  },220);
}
function sfxLose(){
  playNote(392,.3,'sawtooth',.1);
  playNote(330,.35,'sawtooth',.08,0.18);
  playNote(262,.5,'sawtooth',.07,0.38);
  sweep(400,100,.6,'sine',.05,0.2);
}
function sfxClick(){
  sweep(1200,600,.05,'sine',.16);
  playNote(1000,.035,'sine',.12);
  playNoise(0.02,.06);
}
function sfxCombo(){
  sweep(500,1400,.15,'sine',.14);
  playNote(880,.12,'triangle',.1,0.05);
  playNoise(0.02,.04);
}
function sfxShield(){
  chord([330,440,554],.4,'sine',.14);
  sweep(300,600,.3,'triangle',.1,0.1);
}
function sfxIce(){
  playNoise(0.06,.12);
  sweep(2000,400,.08,'sine',.1);
  playNote(1800,.05,'sine',.08,0.03);
}
function sfxCountdown(){
  sweep(600,300,.15,'sine',.12);
  playNote(440,.1,'triangle',.08,0.05);
}
function sfxUseItem(){
  [440,554,659,880].forEach((f,i)=>playNote(f,.2,'sine',.06,i*0.05));
  sweep(300,1200,.3,'sine',.04);
}

// --- 背景音乐（多声部�?---
function startBGM(){
  if(!audioCtx||!musicOn||bgmTimer)return;
  let step=0;
  const CHORDS=[
    [130.81,196.00,261.63],
    [110.00,164.81,220.00],
    [146.83,220.00,293.66],
    [196.00,293.66,392.00]
  ];
  const BASS=[0,0,3,3,5,5,3,3, 2,2,4,4,0,0,3,3];
  const MELODY=[4,5,7,5, 4,2,4,5, 7,5,4,2, 0,2,4,2, 5,7,5,4, 2,4,5,7, 5,4,2,0, 2,4,5,4];
  const ST=0.4;

  function batch(){
    if(!audioCtx||!musicOn)return;
    const now=audioCtx.currentTime;
    for(let i=0;i<8;i++){
      const t=now+i*ST;
      const ci=Math.floor(step/8)%4;
      const ch=CHORDS[ci];
      // bass
      const bo=audioCtx.createOscillator(),bg=audioCtx.createGain();
      bo.type='sine';bo.frequency.value=BASS[step%BASS.length]*0.5;
      bg.gain.setValueAtTime(0.001,t);
      bg.gain.linearRampToValueAtTime(0.16,t+0.04);
      bg.gain.linearRampToValueAtTime(0.08,t+ST*0.7);
      bg.gain.linearRampToValueAtTime(0.001,t+ST*0.95);
      bo.connect(bg);bg.connect(bgmGain);bo.start(t);bo.stop(t+ST);
      // pad
      ch.forEach(f=>{
        const po=audioCtx.createOscillator(),pg=audioCtx.createGain();
        po.type='triangle';po.frequency.value=f;
        pg.gain.setValueAtTime(0.001,t);
        pg.gain.linearRampToValueAtTime(0.04,t+0.1);
        pg.gain.linearRampToValueAtTime(0.02,t+ST*0.8);
        pg.gain.linearRampToValueAtTime(0.001,t+ST*0.95);
        po.connect(pg);pg.connect(bgmGain);po.start(t);po.stop(t+ST);
      });
      // melody
      const mf=PENT[MELODY[step%MELODY.length]%PENT.length];
      const mo=audioCtx.createOscillator(),mg=audioCtx.createGain();
      mo.type='sine';mo.frequency.value=mf;
      mg.gain.setValueAtTime(0.001,t);
      mg.gain.linearRampToValueAtTime(0.1,t+0.02);
      mg.gain.linearRampToValueAtTime(0.05,t+ST*0.4);
      mg.gain.linearRampToValueAtTime(0.001,t+ST*0.9);
      mo.connect(mg);mg.connect(bgmGain);mo.start(t);mo.stop(t+ST);
      // light percussion every other step
      if(step%2===0){
        const len=Math.floor(audioCtx.sampleRate*0.03);
        const buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate);
        const d=buf.getChannelData(0);
        for(let j=0;j<len;j++)d[j]=(Math.random()*2-1)*Math.pow(1-j/len,3);
        const ns=audioCtx.createBufferSource();ns.buffer=buf;
        const ng=audioCtx.createGain();ng.gain.value=0.06;
        const hpf=audioCtx.createBiquadFilter();hpf.type='highpass';hpf.frequency.value=5000;
        ns.connect(hpf);hpf.connect(ng);ng.connect(bgmGain);ns.start(t);
      }
      step++;
    }
  }
  batch();
  bgmTimer=setInterval(batch,ST*8*1000);
}
function stopBGM(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null}}


// ===== 游戏状�?=====
let sessionId=0;
let state={
  screen:'home',level:0,
  cards:[],rows:0,cols:0,
  selected:[],movesLeft:0,score:0,
  adContinuesThisLevel:0,
  gameActive:false,processing:false,
  shieldActive:false,
  hintsLeft:5,
  unlockedItems:[],
  previewTimer:null,
  comboCount:0,
  maxCombo:0,
  mistakes:0,
  timerCards:{},
  mines:new Set(),
  cropMatched:{},
  mineHits:0,
  timerPausedUntil:0,
};

// ===== 关卡目标 =====
const OBJ_LABELS={moves_left:'剩余步数',max_combo:'连击',no_mistake:'零失误',match_crop:'指定作物',no_mine_hit:'零踩雷'};
function getLevelStarKey(lvIndex){
  const lv=LEVELS[lvIndex];
  return lv&&lv.id?lv.id:String(lvIndex);
}
function getLevelStars(lvIndex){
  const key=getLevelStarKey(lvIndex);
  return save.stars[key]||save.stars[lvIndex]||0;
}
function setLevelStars(lvIndex,stars){
  const key=getLevelStarKey(lvIndex);
  const prev=getLevelStars(lvIndex);
  if(stars>prev)save.stars[key]=stars;
}
function checkBonusMet(bonus){
  switch(bonus.type){
    case'moves_left':return state.movesLeft>=(bonus.min||1);
    case'max_combo':return state.maxCombo>=(bonus.min||2);
    case'no_mistake':return state.mistakes===0;
    case'match_crop':return (state.cropMatched[bonus.crop]||0)>=(bonus.min||3);
    case'no_mine_hit':return state.mineHits===0;
    default:return false;
  }
}
function getBonusProgress(bonus){
  switch(bonus.type){
    case'moves_left':return Math.min(state.movesLeft,bonus.min||1)+'/'+(bonus.min||1);
    case'max_combo':return Math.min(state.maxCombo,bonus.min||2)+'/'+(bonus.min||2);
    case'no_mistake':return state.mistakes===0?'0/0':state.mistakes+'次失误';
    case'match_crop':{
      const crop=CROPS.find(c=>c.id===bonus.crop);
      const name=crop?crop.name:(bonus.crop||'作物');
      return name+' '+(state.cropMatched[bonus.crop]||0)+'/'+(bonus.min||3);
    }
    case'no_mine_hit':return state.mineHits===0?'未踩雷':state.mineHits+'次踩雷';
    default:return '';
  }
}
function calcStarsFromObjectives(lv){
  if(!lv.objective||!lv.objective.bonus||!lv.objective.bonus.length){
    const ratio=state.movesLeft/lv.moves;
    let stars=1;
    if(ratio>=.3)stars=2;
    if(ratio>=.5)stars=3;
    return stars;
  }
  let stars=1;
  lv.objective.bonus.forEach(b=>{
    if(checkBonusMet(b)&&b.star>stars)stars=b.star;
  });
  return stars;
}
function updateObjectiveUI(){
  const hud=$('objectiveHud');
  if(!hud)return;
  const lv=LEVELS[state.level];
  if(!lv||!lv.objective||!lv.objective.bonus||!lv.objective.bonus.length){
    hud.style.display='none';
    return;
  }
  hud.style.display='flex';
  const bonus=lv.objective.bonus.find(b=>b.star===3)||lv.objective.bonus[lv.objective.bonus.length-1];
  const nameEl=$('objName');
  const progEl=$('objProgress');
  if(nameEl){
    const label=OBJ_LABELS[bonus.type]||'目标';
    nameEl.textContent='★'+bonus.star+' '+label+(bonus.type==='moves_left'?' ≥'+bonus.min:bonus.type==='max_combo'?' ≥'+bonus.min:bonus.type==='match_crop'?' ≥'+(bonus.min||3):'');
  }
  if(progEl){
    progEl.textContent=getBonusProgress(bonus);
    progEl.style.color=checkBonusMet(bonus)?'#22c55e':'#f59e0b';
  }
}
function recordMistake(){
  state.mistakes++;
  updateObjectiveUI();
}

// ===== 存档 =====
let save={cleared:0,stars:{},music:true,sfx:true,stamina:STAMINA_MAX,maxStamina:STAMINA_MAX,lastStaminaTime:0,coins:100,hintBonus:0,inventory:{},experienceMode:false,progressBackup:null,skin:'spring'};
function migrateSave(){
  if(save.stamina==null)save.stamina=STAMINA_MAX;
  if(save.maxStamina==null)save.maxStamina=STAMINA_MAX;
  if(!save.lastStaminaTime)save.lastStaminaTime=Date.now();
  if(save.coins==null)save.coins=100;
  if(save.hintBonus==null)save.hintBonus=0;
  if(save.experienceMode==null)save.experienceMode=false;
  if(save.progressBackup===undefined)save.progressBackup=null;
  if(!save.skin||!SKINS[save.skin])save.skin='spring';
  // 若当前皮肤因进度不足已锁定，回退到春
  if(save.skin!=='spring'&&!isSkinUnlocked(save.skin))save.skin='spring';
  if(typeof FarmAds!=='undefined')FarmAds.ensureDaily(save);
  ensureInventory();
}
function isLevelUnlocked(i){
  return !!save.experienceMode||i<=save.cleared;
}
function setExperienceMode(on){
  on=!!on;
  if(on&&!save.experienceMode){
    // 进入体验模式时备份通关进度（不修改 cleared，仅作记录）
    save.progressBackup={cleared:save.cleared,stars:Object.assign({},save.stars||{}),at:Date.now()};
  }
  save.experienceMode=on;
  if(!on){
    // 关闭体验模式后继续使用真实通关进度；备份保留可查
  }
  writeSave();
}
function loadSave(){try{const s=localStorage.getItem('farm_flip_save');if(s)save=JSON.parse(s);migrateSave()}catch(e){migrateSave()}}
function writeSave(){try{localStorage.setItem('farm_flip_save',JSON.stringify(save))}catch(e){}}

// ===== 体力系统 =====
let staminaTimer=null;
function tickStamina(){
  migrateSave();
  const now=Date.now();
  if(save.stamina>=save.maxStamina){
    save.lastStaminaTime=now;
    return;
  }
  while(save.stamina<save.maxStamina&&now-save.lastStaminaTime>=STAMINA_REGEN_MS){
    save.stamina++;
    save.lastStaminaTime+=STAMINA_REGEN_MS;
  }
  if(save.stamina>=save.maxStamina)save.lastStaminaTime=now;
}
function getStaminaRegenRemain(){
  tickStamina();
  if(save.stamina>=save.maxStamina)return 0;
  return STAMINA_REGEN_MS-(Date.now()-save.lastStaminaTime);
}
function formatTime(ms){
  const s=Math.ceil(ms/1000);
  const m=Math.floor(s/60);
  const sec=s%60;
  return m+':'+(sec<10?'0':'')+sec;
}
function updateStaminaUI(){
  tickStamina();
  const stText=save.stamina+'/'+save.maxStamina;
  const remain=getStaminaRegenRemain();
  const timerText=remain>0?formatTime(remain):'';
  const coinText=save.coins;
  const el=id=>{const e=$(id);return e};
  if(el('homeStamina'))el('homeStamina').textContent=stText;
  if(el('homeStaminaTimer'))el('homeStaminaTimer').textContent=timerText;
  if(el('homeCoins'))el('homeCoins').textContent=coinText;
  if(el('lvStamina'))el('lvStamina').textContent='⚡'+save.stamina;
  if(el('lvCoins'))el('lvCoins').textContent='🪙'+save.coins;
  if(el('shopCoins'))el('shopCoins').textContent=save.coins;
  if(el('shopStamina'))el('shopStamina').textContent=save.stamina;
  if(el('shopStaminaMax'))el('shopStaminaMax').textContent=save.maxStamina;
}
function startStaminaTimer(){
  if(staminaTimer)return;
  staminaTimer=setInterval(()=>{
    tickStamina();
    updateStaminaUI();
    if($('noStaminaModal')&&$('noStaminaModal').classList.contains('show')){
      const remain=getStaminaRegenRemain();
      const info=$('staminaRegenInfo');
      if(info)info.textContent=remain>0?'⏳ '+formatTime(remain)+' 后恢复1点体力':'体力已恢复，可以开始游戏了！';
    }
  },1000);
}
function consumeStamina(){
  tickStamina();
  if(save.stamina<STAMINA_COST)return false;
  save.stamina-=STAMINA_COST;
  if(save.stamina<save.maxStamina)save.lastStaminaTime=Date.now();
  writeSave();
  updateStaminaUI();
  return true;
}

// ===== 商城 =====
function openShop(){
  tickStamina();
  updateStaminaUI();
  renderShop();
  $('shopModal').classList.add('show');
}
function closeShop(){$('shopModal').classList.remove('show')}
function renderShop(){
  const list=$('shopList');
  list.innerHTML='';
  // 广告入口：体力优先，再金币
  if(typeof FarmAds!=='undefined'){
    FarmAds.ensureDaily(save);
    tickStamina();
    const stLeft=FarmAds.remaining(save,'stamina');
    const stFull=save.stamina>=save.maxStamina;
    const stRow=document.createElement('div');
    stRow.className='shop-item shop-ad-item';
    stRow.innerHTML=`<span class="shop-item-icon">⚡</span><div class="shop-item-info"><div class="shop-item-name">看广告得体力</div><div class="shop-item-desc">免费恢复 1 点体力</div></div><span class="shop-item-price">今日剩${stLeft}次</span>`;
    const stBtn=document.createElement('button');
    stBtn.className='btn-buy btn-ad btn-ad-sm';
    stBtn.textContent=stFull?'已满':(stLeft>0?'看广告':'已达上限');
    stBtn.disabled=stFull||stLeft<=0;
    stBtn.addEventListener('click',()=>onAdStamina($('shopList')));
    stRow.appendChild(stBtn);
    list.appendChild(stRow);

    const coinLeft=FarmAds.remaining(save,'free_coins');
    const coinRow=document.createElement('div');
    coinRow.className='shop-item shop-ad-item';
    coinRow.innerHTML=`<span class="shop-item-icon">🪙</span><div class="shop-item-info"><div class="shop-item-name">看广告领金币</div><div class="shop-item-desc">免费获得 ${AD_FREE_COINS} 金币</div></div><span class="shop-item-price">今日剩${coinLeft}次</span>`;
    const coinBtn=document.createElement('button');
    coinBtn.className='btn-buy btn-ad btn-ad-sm';
    coinBtn.textContent=coinLeft>0?'看广告':'已达上限';
    coinBtn.disabled=coinLeft<=0;
    coinBtn.addEventListener('click',()=>onAdFreeCoins());
    coinRow.appendChild(coinBtn);
    list.appendChild(coinRow);
  }
  let lastCat='';
  SHOP_ITEMS.forEach(item=>{
    if(item.category&&item.category!==lastCat){
      lastCat=item.category;
      const title=document.createElement('div');
      title.className='shop-section-title';
      title.textContent=item.category==='item'?'🎒 战斗道具':'📦 补给';
      list.appendChild(title);
    }
    const row=document.createElement('div');
    row.className='shop-item';
    let disabled=false;
    let desc=item.desc;
    if(item.action==='stamina1'&&save.stamina>=save.maxStamina)disabled=true;
    if(item.action==='staminaFull'&&save.stamina>=save.maxStamina)disabled=true;
    if(item.action==='hints5'&&save.hintBonus>=HINT_BONUS_MAX)disabled=true;
    if(item.action==='buyItem'){
      if(!isItemUnlocked(item.cropId)){
        disabled=true;
        desc='通关第'+getItemUnlockLevel(item.cropId)+'关解锁';
      }
    }
    if(save.coins<item.price)disabled=true;
    row.innerHTML=`<span class="shop-item-icon">${item.icon}</span><div class="shop-item-info"><div class="shop-item-name">${item.name}</div><div class="shop-item-desc">${desc}</div></div><span class="shop-item-price">🪙${item.price}</span>`;
    const btn=document.createElement('button');
    btn.className='btn-buy';
    btn.textContent='购买';
    btn.disabled=disabled;
    btn.addEventListener('click',()=>buyShopItem(item.id));
    row.appendChild(btn);
    list.appendChild(row);
  });
}
function buyShopItem(id){
  const item=SHOP_ITEMS.find(i=>i.id===id);
  if(!item||save.coins<item.price)return;
  tickStamina();
  if(item.action==='stamina1'){
    if(save.stamina>=save.maxStamina)return;
    save.coins-=item.price;
    save.stamina=Math.min(save.maxStamina,save.stamina+1);
    if(save.stamina>=save.maxStamina)save.lastStaminaTime=Date.now();
  }else if(item.action==='staminaFull'){
    if(save.stamina>=save.maxStamina)return;
    save.coins-=item.price;
    save.stamina=save.maxStamina;
    save.lastStaminaTime=Date.now();
  }else if(item.action==='hints5'){
    if(save.hintBonus>=HINT_BONUS_MAX)return;
    save.coins-=item.price;
    save.hintBonus=Math.min(HINT_BONUS_MAX,save.hintBonus+5);
  }else if(item.action==='buyItem'){
    if(!isItemUnlocked(item.cropId))return;
    save.coins-=item.price;
    ensureInventory();
    save.inventory[item.cropId]=(save.inventory[item.cropId]||0)+1;
  }
  sfxClick();
  writeSave();
  updateStaminaUI();
  updateHomeUI();
  renderShop();
  if(state.screen==='game')renderItems();
  showFloatAt('购买成功！',$('shopList'));
}
function openNoStamina(){
  const remain=getStaminaRegenRemain();
  const info=$('staminaRegenInfo');
  if(info)info.textContent=remain>0?'⏳ '+formatTime(remain)+' 后恢复1点体力':'体力已恢复！';
  refreshAdStaminaButton();
  $('noStaminaModal').classList.add('show');
}
function closeNoStamina(){$('noStaminaModal').classList.remove('show')}

function tryStartLevel(lvIndex){
  if(!isLevelUnlocked(lvIndex)){
    showFloatAt('🔒 请先通关前面的关卡！',$('levelMap')||$('homeScreen'));
    return;
  }
  // 体验模式跳过体力消耗，方便抽选关卡测试
  if(!save.experienceMode){
    tickStamina();
    if(save.stamina<STAMINA_COST){
      openNoStamina();
      return;
    }
    if(!consumeStamina()){openNoStamina();return}
  }
  startLevel(lvIndex);
}

// 会话级教学追踪（刷新页面即重置，不存localStorage�?
let shownTutorials=new Set();

// ===== DOM =====
const $=id=>document.getElementById(id);

// ===== 屏幕切换 =====
function showScreen(name){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  $(name+'Screen').classList.add('active');
  state.screen=name;
}
preloadCardImages();
validateLevelsConfig();
function goHome(){
  cancelAllTimers();
  closeAllModals();
  stopBGM();
  showScreen('home');
  updateHomeUI();
}
function closeAllModals(){
  document.querySelectorAll('.modal').forEach(m=>m.classList.remove('show'));
  const gm=$('guessModal');if(gm)gm.classList.remove('show');
  const tm=$('tutorialModal');if(tm)tm.classList.remove('show');
}

// ===== 主页 =====
function updateHomeUI(){
  tickStamina();
  $('homeCleared').textContent=save.cleared;
  let totalStars=0;
  for(const k in save.stars)totalStars+=save.stars[k];
  $('homeStars').textContent=totalStars;
  let itemCount=getTotalInventory();
  $('homeItems').textContent=itemCount;
  updateStaminaUI();
  const sub=$('homeScreen')&&document.querySelector('.home-sub');
  if(sub)sub.textContent=save.experienceMode?'体验模式 · 可自由选关':'翻牌 · 消除 · 闯关';
}

// ===== 关卡地图 =====
function showLevels(){
  showScreen('level');
  renderLevelMap();
}
function renderLevelMap(){
  const map=$('levelMap');
  map.innerHTML='';

  const total=LEVELS.length;

  // 双列蜿蜒：偶数索引在�?25%)，奇数索引在�?75%)
  // 不等距分布，差异更大，蜿蜒感更强
  const spacings=[55,100,50,105,55,95,50,100,55,105,50,95,55,100,50,105,55,95,50,100,55,105,50,95,55,100,50,105,55];
  const leftX=25;
  const rightX=75;
  const positions=[];
  let curY=30;
  for(let i=0;i<total;i++){
    const xPct=(i%2===0)?leftX:rightX;
    positions.push({xPct,yPx:curY,i});
    curY+=spacings[i]||70;
  }
  const mapH=curY+80;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','level-path');
  svg.style.height=mapH+'px';
  svg.setAttribute('viewBox','0 0 100 '+mapH);
  svg.setAttribute('preserveAspectRatio','none');
  let pathD='M'+positions[0].xPct+','+positions[0].yPx;
  for(let i=1;i<positions.length;i++){
    const p=positions[i-1],c=positions[i];
    const my=(p.yPx+c.yPx)/2;
    pathD+=' C'+p.xPct+','+my+' '+c.xPct+','+my+' '+c.xPct+','+c.yPx;
  }
  svg.innerHTML='<path d="'+pathD+'" fill="none" stroke="rgba(101,163,13,.3)" stroke-width="1.2" stroke-linecap="round"/>';
  map.appendChild(svg);

  // 装饰
  const decos=[
    {x:88,y:80,s:'🌻'},{x:8,y:200,s:''},{x:90,y:350,s:'🏡'},
    {x:6,y:500,s:'🌈'},{x:88,y:650,s:'🌷'},{x:8,y:800,s:'🌻'}
  ];
  decos.forEach(d=>{
    if(d.y<mapH){
      const el=document.createElement('span');
      el.className='lm-deco';
      el.style.cssText='left:'+d.x+'%;top:'+d.y+'px;font-size:'+d.s+'px';
      el.textContent=d.s;
      map.appendChild(el);
    }
  });

  // 关卡节点
  positions.forEach(p=>{
    const i=p.i;
    const node=document.createElement('div');
    node.className='ln';
    const unlocked=isLevelUnlocked(i);
    const stars=getLevelStars(i);

    if(i<save.cleared)node.classList.add('done');
    else if(i===save.cleared)node.classList.add('current');
    else if(unlocked)node.classList.add('exp-open');
    else node.classList.add('locked');

    const content=document.createElement('span');
    if(node.classList.contains('done')&&!save.experienceMode){
      content.textContent='\u2713';
      content.style.fontSize='18px';
    }else if(node.classList.contains('locked')){
      content.textContent='\u{1F512}';
      content.style.fontSize='14px';
    }else{
      content.textContent=i+1;
    }
    node.appendChild(content);

    // 关名标签
    const lvData=LEVELS[i];
    if(lvData&&lvData.name){
      const nameTag=document.createElement('div');
      nameTag.className='ln-name';
      nameTag.textContent=lvData.name;
      node.appendChild(nameTag);
    }

    // 章节标签
    const ch=CHAPTERS.find(c=>i===c.start);
    if(ch){
      const tag=document.createElement('div');
      tag.className='ln-tag';
      tag.textContent='Ch.'+(CHAPTERS.indexOf(ch)+1)+' '+ch.name;
      node.appendChild(tag);
    }

    // 星星
    if(unlocked&&i<save.cleared&&stars>0){
      const starEl=document.createElement('div');
      starEl.style.cssText='position:absolute;top:-14px;left:50%;transform:translateX(-50%);font-size:9px;letter-spacing:-1px;white-space:nowrap';
      starEl.textContent='\u2B50'.repeat(stars);
      node.appendChild(starEl);
    }

    if(unlocked){
      node.addEventListener('click',()=>{sfxClick();tryStartLevel(i)});
    }

    node.style.left='calc('+p.xPct+'% - 21px)';
    node.style.top=p.yPx+'px';
    map.appendChild(node);
  });

  // 占位元素
  const spacer=document.createElement('div');
  spacer.style.height=mapH+'px';
  spacer.style.pointerEvents='none';
  map.appendChild(spacer);

  $('lpFill').style.width=((save.experienceMode?LEVELS.length:save.cleared)/total*100)+'%';
  $('lpCount').textContent=(save.experienceMode?'体验':save.cleared)+'/'+total;
  updateStaminaUI();

  const btnC=$('btnChallenge');
  if(save.experienceMode){
    btnC.textContent='\u{1F9EA} 体验模式 · 点选任意关卡';
  }else{
    btnC.textContent='\u{1F331} 挑战第 '+(save.cleared<total?save.cleared+1:total)+' 关';
  }
  btnC.className='btn btn-challenge btn-lg';
  btnC.onclick=()=>{sfxClick();tryStartLevel(save.cleared<total?save.cleared:total-1)};

  setTimeout(()=>{
    const cur=map.querySelector('.ln.current');
    if(cur)cur.scrollIntoView({block:'center',behavior:'smooth'});
  },100);
}

// ===== 开始关�?=====
function startLevel(lvIndex){
  initAudio();
  if(musicOn)startBGM();
  sessionId++;
  const lv=LEVELS[lvIndex];
  state.level=lvIndex;
  state.rows=lv.r;state.cols=lv.c;
  state.movesLeft=lv.moves;
  state.score=0;
  state.selected=[];
  state.gameActive=false;
  state.processing=false;
  state.shieldActive=false;
  state.hintsLeft=5+(save.hintBonus||0);
  state.comboCount=0;
  state.maxCombo=0;
  state.mistakes=0;
  state.cropMatched={};
  state.mineHits=0;
  state.timerPausedUntil=0;
  state.adContinuesThisLevel=0;
  if(state.previewTimer){clearInterval(state.previewTimer);state.previewTimer=null}
  state.timerCards={};
  state.mines=new Set();

  state.unlockedItems=[];
  for(const k in ITEM_UNLOCKS){
    if(save.cleared>=parseInt(k)-1)state.unlockedItems.push(ITEM_UNLOCKS[k]);
  }

  showScreen('game');
  applySkin();
  var _gm=document.getElementById('guessModal');if(_gm)_gm.classList.remove('show');
  const ch=CHAPTERS.find(c=>lvIndex>=c.start&&lvIndex<=c.end);
  const lvName=lv.name||('第 '+(lvIndex+1)+' 关');
  $('levelBadge').textContent=lvName+(ch?' · '+ch.name:'');
  $('shieldHud').classList.remove('show');
  closeAllModals();

  generateBoard();
  renderItems();
  updateUI();
  updateObjectiveUI();
  $('hintCount').textContent=state.hintsLeft;

  requestAnimationFrame(()=>{
    updateCellSize();
    renderBoard();
    const newTutorials=checkNewTutorials(lvIndex);
    if(newTutorials.length>0){showTutorialModal(newTutorials,0);}
    else{startPreview();}
  });
}

// ===== 动态格子大�?=====
function updateCellSize(){
  const board=$('board');
  const area=document.querySelector('.board-area');
  if(!area)return;
  const gap=state.cols>6?2:state.cols>5?3:4;
  // 竖向长方形；牌略缩小以容纳更大棋盘 / 更多牌组
  const CARD_RATIO=1.22;
  const viewportH=window.innerHeight||document.documentElement.clientHeight;
  const topBar=document.querySelector('.game-top-bar');
  const flipBar=document.querySelector('.flip-indicator');
  const bottomBar=document.querySelector('.game-bottom-bar');
  const toggle=document.getElementById('bottomToggle');
  const topUI=(topBar?topBar.getBoundingClientRect().height:100)+(flipBar?flipBar.getBoundingClientRect().height:32)+12;
  const bottomUI=(bottomBar?bottomBar.getBoundingClientRect().height:72)
    +(toggle&&!toggle.classList.contains('hidden')?toggle.getBoundingClientRect().height:0)+16;
  const availH=viewportH-topUI-bottomUI;
  const availW=Math.min(area.clientWidth-8,500);
  const boardPad=state.cols>=9?8:state.cols>=7?12:16;
  const cw=Math.floor((availW-gap*(state.cols-1)-boardPad)/state.cols);
  const ch=Math.floor((availH-gap*(state.rows-1)-boardPad)/state.rows);
  const isNarrow=window.innerWidth<400;
  const isShort=viewportH<700;
  const dense=state.cols*state.rows>=48;
  const minW=dense?(isNarrow?20:22):(isNarrow?24:26);
  const maxW=dense?(isShort?36:isNarrow?38:42):(isShort?44:isNarrow?48:52);
  let cellW=Math.min(cw,maxW,Math.floor(ch/CARD_RATIO));
  cellW=Math.max(minW,cellW);
  let cellH=Math.floor(cellW*CARD_RATIO);
  if(cellH>ch){
    cellH=Math.max(Math.floor(minW*CARD_RATIO),ch);
    cellW=Math.max(minW,Math.floor(cellH/CARD_RATIO));
    cellH=Math.floor(cellW*CARD_RATIO);
  }
  board.style.gridTemplateColumns=`repeat(${state.cols},${cellW}px)`;
  board.style.gridTemplateRows=`repeat(${state.rows},${cellH}px)`;
  board.style.padding=Math.max(4,Math.floor(boardPad/2))+'px';
  board.style.gap=gap+'px';
  const fs=Math.max(12,Math.min(22,cellW-10));
  const bfs=Math.max(10,fs-8);
  let dyn=$('dynStyle');
  if(!dyn){dyn=document.createElement('style');dyn.id='dynStyle';document.head.appendChild(dyn)}
  dyn.textContent=`.card{width:${cellW}px;height:${cellH}px;font-size:${fs}px}.card-back::after{font-size:${bfs}px}`;
  const bottomArea=bottomBar;
  if(bottomArea&&toggle){
    const boardH=cellH*state.rows+gap*(state.rows-1)+boardPad;
    if(boardH>availH-8){
      bottomArea.classList.add('collapsed');
      toggle.classList.remove('hidden');
    }else{
      bottomArea.classList.remove('collapsed');
      toggle.classList.add('hidden');
    }
  }
}

// ===== 生成棋盘 =====
function generateBoard(){
  const lv=LEVELS[state.level];
  const typeCount=Math.min(lv.types,CROPS.length);
  const activeCrops=CROPS.slice(0,typeCount);
  const total=state.rows*state.cols;
  // 棋盘格数必须是 3 的倍数，否则无法保证全部可消
  if(total%3!==0){
    console.error('[generateBoard] level',lv.id,'board',state.rows+'x'+state.cols,'=',total,'MUST be divisible by 3');
  }
  // 统计每种作物张数（始终为 3 的倍数）
  const counts=new Array(typeCount).fill(0);
  const base=Math.floor(total/typeCount/3)*3;
  for(let i=0;i<typeCount;i++)counts[i]=base;
  let remain=total-base*typeCount;
  // 指定作物星级目标：保证该作物有足够张数（min 次三消 = min*3 张）
  const cropNeed={};
  ((lv.objective&&lv.objective.bonus)||[]).forEach(b=>{
    if(b.type==='match_crop'&&b.crop){
      const idx=activeCrops.findIndex(c=>c.id===b.crop);
      if(idx>=0)cropNeed[idx]=Math.max(cropNeed[idx]||0,(b.min||1)*3);
    }
  });
  Object.keys(cropNeed).forEach(k=>{
    const idx=+k;
    const need=cropNeed[idx];
    while(counts[idx]<need&&remain>=3){
      counts[idx]+=3;
      remain-=3;
    }
    while(counts[idx]<need){
      let donor=-1,donorCnt=-1;
      for(let i=0;i<typeCount;i++){
        if(i===idx)continue;
        if(counts[i]>=6&&counts[i]>donorCnt){donor=i;donorCnt=counts[i];}
      }
      if(donor<0)break;
      counts[donor]-=3;
      counts[idx]+=3;
    }
  });
  while(remain>=3){
    counts[Math.floor(Math.random()*typeCount)]+=3;
    remain-=3;
  }
  // remain 此时应为 0（total 为 3 倍数时）；绝不把 1–2 张孤儿牌塞进某一类型
  let deck=[];
  activeCrops.forEach((crop,i)=>{
    const n=counts[i]-counts[i]%3;
    for(let k=0;k<n;k++)deck.push(crop.id);
  });
  while(deck.length+3<=total){
    const crop=activeCrops[Math.floor(Math.random()*activeCrops.length)];
    deck.push(crop.id,crop.id,crop.id);
  }
  if(deck.length>total)deck=deck.slice(0,total-total%3);
  if(deck.length!==total){
    console.error('[generateBoard] deck',deck.length,'!= total',total,'level',lv.id,'remain would break solvability — check level size');
  }
  for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
  state.cards=[];
  let idx=0;
  for(let r=0;r<state.rows;r++){
    for(let c=0;c<state.cols;c++){
      // 若 deck 不足（非法关卡尺寸），用已匹配占位，避免生成不可消孤儿牌
      if(idx>=deck.length){
        state.cards.push({type:activeCrops[0].id,row:r,col:c,flipped:false,matched:true,disabled:true,index:idx,special:null,frozenClicks:0,altType:null,growIn:0,flipPairId:null});
      }else{
        state.cards.push({type:deck[idx],row:r,col:c,flipped:false,matched:false,disabled:false,index:idx,special:null,frozenClicks:0,altType:null,growIn:0,flipPairId:null});
      }
      idx++;
    }
  }
  insertSpecialCards();
  placeMines();
  assertDeckSolvable(lv.id);
}

/** 开发期校验：每种未匹配作物数量必须是 3 的倍数 */
function assertDeckSolvable(levelId){
  const tally={};
  state.cards.forEach(c=>{
    if(c.matched)return;
    tally[c.type]=(tally[c.type]||0)+1;
  });
  const bad=Object.keys(tally).filter(k=>tally[k]%3!==0);
  if(bad.length){
    console.error('[assertDeckSolvable] level',levelId,'broken types',bad.map(k=>k+':'+tally[k]).join(', '),'— regenerating');
    // 绝不带着不可消牌开局：重新生成（有上限，避免死循环）
    if((state._regenTries||0)<3){
      state._regenTries=(state._regenTries||0)+1;
      generateBoard();
      return;
    }
    console.error('[assertDeckSolvable] regenerate failed for',levelId);
  }else{
    state._regenTries=0;
  }
}

/** 启动时检查全部关卡配置，确保棋盘可消、牌组数量合法 */
function validateLevelsConfig(){
  if(!LEVELS||!LEVELS.length)return;
  LEVELS.forEach((lv,i)=>{
    const total=(lv.r||0)*(lv.c||0);
    if(total%3!==0){
      console.error('[levels] #'+(i+1),lv.id,'board',lv.r+'x'+lv.c,'='+total,'must be divisible by 3');
    }
    if((lv.types||0)>CROPS.length){
      console.error('[levels] #'+(i+1),lv.id,'types',lv.types,'> CROPS',CROPS.length);
    }
    ((lv.objective&&lv.objective.bonus)||[]).forEach(b=>{
      if(b.type==='match_crop'&&b.crop){
        const idx=CROPS.findIndex(c=>c.id===b.crop);
        if(idx<0)console.error('[levels]',lv.id,'unknown match_crop',b.crop);
        else if(idx>=(lv.types||0))console.error('[levels]',lv.id,'match_crop',b.crop,'not in first',lv.types,'types');
      }
    });
  });
}

function getNeighborCards(card){
  const dirs=[[0,1],[0,-1],[1,0],[-1,0]];
  const list=[];
  dirs.forEach(([dr,dc])=>{
    const nr=card.row+dr,nc=card.col+dc;
    if(nr>=0&&nr<state.rows&&nc>=0&&nc<state.cols)list.push(state.cards[nr*state.cols+nc]);
  });
  return list;
}

/** 锁定/虫蛀必须邻接至少一张可直接翻开消除的牌，避免孤岛无法解锁 */
function canPlaceBlocker(card){
  return getNeighborCards(card).some(n=>{
    if(!n||n.matched)return false;
    // 邻接也不能是阻挡类；种子未成熟前不算可靠解锁源
    if(n.special==='locked'||n.special==='pest')return false;
    if(n.special==='seed'&&n.growIn>0)return false;
    return true;
  });
}

function pickSpecialTarget(type){
  const avail=state.cards.filter(c=>!c.matched&&c.special===null);
  if(!avail.length)return null;
  if(type==='locked'||type==='pest'){
    const good=avail.filter(canPlaceBlocker);
    if(good.length)return good[Math.floor(Math.random()*good.length)];
    return null; // 放不下就不放，宁缺勿卡死
  }
  return avail[Math.floor(Math.random()*avail.length)];
}

function insertSpecialCards(){
  const lv=LEVELS[state.level];
  const sc=lv.specialCards;
  if(!sc)return;
  // 先放非阻挡类，最后放 locked/pest，便于找到可解锁邻居
  const order=['rainbow','frozen','ghost','timer','seed','chain','locked','pest'];
  order.forEach(type=>{
    const count=sc[type]||0;
    for(let i=0;i<count;i++){
      const c=pickSpecialTarget(type);
      if(!c)break;
      c.special=type;
      if(type==='seed')c.growIn=3;
    }
  });
  // 双面卡单独成对放置，保证翻转后各作物数量仍为 3 的倍数
  insertFlipPairs(sc.flip||0);
}

/** 双面卡成对：一张 A↔B，配对一张 B↔A；成对翻转不改变全局可消性 */
function insertFlipPairs(count){
  let n=count-(count%2); // 必须偶数
  let pairSeq=0;
  while(n>=2){
    const avail=state.cards.filter(c=>!c.matched&&c.special===null);
    if(avail.length<2)break;
    const c1=avail[Math.floor(Math.random()*avail.length)];
    const candidates=avail.filter(c=>c.index!==c1.index&&c.type!==c1.type);
    if(!candidates.length){
      // 找不到不同类型的配对，放弃剩余双面卡，避免破坏可消性
      break;
    }
    const c2=candidates[Math.floor(Math.random()*candidates.length)];
    const pairId='fp'+(pairSeq++)+'-'+Date.now().toString(36);
    c1.special='flip';
    c1.altType=c2.type;
    c1.flipPairId=pairId;
    c2.special='flip';
    c2.altType=c1.type;
    c2.flipPairId=pairId;
    n-=2;
  }
}

function findFlipPartner(idx){
  const card=state.cards[idx];
  if(!card||card.special!=='flip'||card.flipPairId==null)return null;
  return state.cards.find(c=>c.index!==idx&&c.flipPairId===card.flipPairId&&!c.matched&&c.special==='flip')||null;
}

function placeMines(){
  const lv=LEVELS[state.level];
  const count=lv.mines||0;
  for(let i=0;i<count;i++){
    const avail=[];
    // 地雷不与彩虹/锁定/冰冻/幽灵/定时等效果叠放
    state.cards.forEach((c,idx)=>{
      if(!c.matched&&!c.special&&!state.mines.has(idx))avail.push(idx);
    });
    if(avail.length>0){
      const pick=avail[Math.floor(Math.random()*avail.length)];
      state.mines.add(pick);
    }
  }
}

// ===== 预览 =====
function startPreview(){
  const lv=LEVELS[state.level];
  const sid=sessionId;
  const hud=$('previewHud');
  const numEl=$('previewNum');
  const boardEl=$('board');
  if(boardEl){
    if(lv.fog)boardEl.classList.add('fog');
    else boardEl.classList.remove('fog');
  }
  // 小屏手机：倒计时移到左上角固定定位，不遮住卡牌
  const isSmallScreen=window.innerWidth<375||window.innerHeight<700;
  if(isSmallScreen){
    hud.style.position='fixed';
    hud.style.top='10px';
    hud.style.left='10px';
    hud.style.right='auto';
  }else{
    hud.style.position='';
    hud.style.top='';
    hud.style.left='';
    hud.style.right='';
  }
  const arcEl=$('previewArc');
  hud.classList.add('show');
  let timeLeft=lv.fog?Math.min(lv.preview||2,2):lv.preview;
  const totalTime=timeLeft;
  numEl.textContent=timeLeft;
  arcEl.style.strokeDashoffset='0';

  state.cards.forEach(c=>{if(c.special!=='ghost'){c.flipped=true;}c.disabled=true;});
  renderBoard();

  state.previewTimer=setInterval(()=>{
    timeLeft--;
    if(timeLeft<=3&&timeLeft>0)sfxCountdown();
    numEl.textContent=timeLeft;
    arcEl.style.strokeDashoffset=((1-timeLeft/totalTime)*125.6).toFixed(1);
    if(timeLeft<=0){
      clearInterval(state.previewTimer);state.previewTimer=null;
      hud.classList.remove('show');
      if(boardEl)boardEl.classList.remove('fog');
      const centerR=(state.rows-1)/2,centerC=(state.cols-1)/2;
      const maxDist=Math.sqrt(centerR*centerR+centerC*centerC)||1;
      state.cards.forEach(card=>{
        const dist=Math.sqrt(Math.pow(card.row-centerR,2)+Math.pow(card.col-centerC,2));
        const delay=(dist/maxDist)*350;
        setTimeout(()=>{
          if(sid!==sessionId)return;
          card.flipped=false;card.disabled=false;
          if(boardEl.children[card.index])boardEl.children[card.index].classList.remove('flipped');
        },delay);
      });
      setTimeout(()=>{if(sid!==sessionId)return;state.gameActive=true;renderBoard()},700);
    }
  },1000);
}

// ===== 渲染 =====
function renderBoard(){
  const board=$('board');
  board.innerHTML='';
  state.cards.forEach((card,i)=>{
    const el=document.createElement('div');
    el.className='card';
    el.dataset.index=i;
    // 特殊卡牌样式
    if(card.special)el.classList.add(card.special);
    if(card.matched){
      el.classList.add('matched');
      el.classList.remove('hint-glow','falling');
      el.innerHTML='<div class="card-inner"><div class="card-front"></div><div class="card-back"></div></div>';
      el.style.visibility='hidden';
    }else if(card.flipped){
      el.classList.add('flipped');
      if(card.special==='rainbow')el.classList.add('rainbow-blur');
      const crop=CROPS.find(c=>c.id===card.type);
      let frontContent=crop?cropImgTag(crop.id):'';
      if(card.special==='rainbow'){
        frontContent='<span class="rainbow-q">?</span>';
      }else if(card.special==='seed'&&card.growIn>0){
        frontContent='<img class="card-img" src="'+SPECIAL_IMG_MAP.seed+'" alt="seed"><span class="seed-count">'+card.growIn+'</span>';
      }else if(card.special&&SPECIAL_ICONS[card.special]){
        frontContent+='<span class="special-icon">'+SPECIAL_ICONS[card.special]+'</span>';
      }
      el.innerHTML=`<div class="card-inner"><div class="card-front">${frontContent}</div><div class="card-back"></div></div>`;
      // 定时卡倒计时显�?
      if(card.special==='timer'&&state.timerCards[i]){
        const timerOverlay=document.createElement('div');
        timerOverlay.className='timer-countdown';
        timerOverlay.textContent=state.timerCards[i].timeLeft;
        el.appendChild(timerOverlay);
      }
    }else{
      // 未翻开时显示特殊卡牌标�?
      let backExtra='';
      if(card.special==='locked')backExtra='<span class="special-icon locked-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.locked+'" alt="locked"></span>';
      else if(card.special==='frozen')backExtra='<span class="snowflake-center">❄️</span><span class="special-icon frozen-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.frozen+'" alt="frozen"></span>';
      else if(card.special==='ghost')backExtra='<span class="special-icon ghost-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.ghost+'" alt="ghost"></span>';
      else if(card.special==='timer')backExtra='<span class="special-icon timer-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.timer+'" alt="timer"></span>';
      else if(card.special==='rainbow')backExtra='<span class="special-icon rainbow-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.rainbow+'" alt="rainbow"></span>';
      else if(card.special==='flip')backExtra='<span class="special-icon flip-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.flip+'" alt="flip"></span>';
      else if(card.special==='seed')backExtra='<span class="special-icon seed-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.seed+'" alt="seed"></span>';
      else if(card.special==='chain')backExtra='<span class="special-icon chain-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.chain+'" alt="chain"></span>';
      else if(card.special==='pest')backExtra='<span class="special-icon pest-icon"><img class="special-badge-img" src="'+SPECIAL_IMG_MAP.pest+'" alt="pest"></span>';
      el.innerHTML=`<div class="card-inner"><div class="card-front"></div><div class="card-back">${backExtra}</div></div>`;
    }
    if(card.disabled||card.matched||!state.gameActive)el.classList.add('disabled');
    if(!card.matched&&!card.disabled&&state.gameActive)el.addEventListener('click',()=>onCardClick(i));
    // 设置卡背背景（四季皮肤）
    const backEl=el.querySelector(".card-back");
    if(backEl&&!card.special){backEl.style.backgroundImage='url("'+getCardBackUrl()+'")';backEl.classList.add('has-bg');}
    // 地雷覆盖�?
    if(state.mines.has(i)){
      const mineOv=document.createElement('div');
      mineOv.className='mine-overlay';
      mineOv.innerHTML='<img class="mine-overlay-img" src="'+SPECIAL_IMG_MAP.mine+'" alt="mine">';
      el.appendChild(mineOv);
    }
    board.appendChild(el);
  });
}

function renderItems(){
  ensureInventory();
  const list=$('itemList');
  const empty=$('itemEmpty');
  list.innerHTML='';
  let hasAny=false;
  CROPS.forEach(crop=>{
    if(!isItemUnlocked(crop.id))return;
    const count=save.inventory[crop.id]||0;
    if(count<=0)return;
    hasAny=true;
    const btn=document.createElement('div');
    btn.className='item-btn';
    btn.innerHTML=`<span class="ie">${crop.reward}</span><span class="ib-name">${crop.rewardName}</span><span class="item-count">×${count}</span>`;
    btn.addEventListener('click',()=>useItem(crop.id));
    list.appendChild(btn);
  });
  if(!hasAny){
    empty.style.display='block';
    list.style.display='none';
    empty.style.cursor='pointer';
    empty.onclick=()=>{sfxClick();openShop()};
  }else{
    empty.style.display='none';
    empty.onclick=null;
    list.style.display='grid';
  }
}

function updateUI(){
  $('vMoves').textContent=state.movesLeft;
  $('vMoves').className='sc-value'+(state.movesLeft<=5?' warn':'');
  $('vLevel').textContent=state.level+1;
  $('vRemain').textContent=state.cards.filter(c=>!c.matched).length;
  for(let i=0;i<3;i++){const el=document.getElementById('fd'+i);if(el)el.classList.toggle('active',i<state.selected.length)}
  $('hintCount').textContent=state.hintsLeft;
  updateObjectiveUI();
}

// ===== 核心玩法 =====
function onCardClick(index){
  if(!state.gameActive||state.processing)return;
  if(state.movesLeft<=0)return;
  const card=state.cards[index];
  if(card.matched||card.flipped||card.disabled)return;
  if(state.selected.length>=3)return;
  // 地雷覆盖层：选中但不翻开，匹配失败时�?�?
  if(state.mines.has(index)){
    if(state.selected.includes(index))return;
    state.selected.push(index);
    sfxClick();
    const el=$('board').children[index];
    el.classList.add('mine-selected');
    updateUI();
    if(state.selected.length===3){
      state.processing=true;
      setTimeout(()=>checkMatch(),350);
    }
    return;
  }
  // 锁定卡：需先消除相邻卡牌
  if(card.special==='locked'){
    showFloatAt('🔒 先消除相邻卡牌解锁！',$('board'));
    return;
  }
  // 虫蛀卡：需邻格成功三消除虫
  if(card.special==='pest'){
    showFloatAt('🐛 先消除相邻卡牌除虫！',$('board'));
    return;
  }
  // 种子卡：发芽前不可翻开匹配
  if(card.special==='seed'&&card.growIn>0){
    showFloatAt('🌱 还需 '+card.growIn+' 步发芽！',$('board'));
    return;
  }
  // 冰冻卡：需点击2�?
  if(card.special==='frozen'){
    if(!card.frozenClicks)card.frozenClicks=0;
    card.frozenClicks++;
    if(card.frozenClicks<2){
      const el=$('board').children[index];
      sfxIce();
      el.classList.add('frozen-crack');
      showFloatAt('❄️ 再点一次破冰！',el);
      setTimeout(()=>{if(el)el.classList.remove('frozen-crack')},500);
      return;
    }
  }
  // 冰冻卡破冰后：清除冰冻效果，变普通卡
  if(card.special==='frozen'){
    card.special=null;
    card.frozenClicks=0;
    const el2=$('board').children[index];
    if(el2){
      el2.classList.remove('frozen','frozen-crack');
      el2.querySelectorAll('.snowflake-center,.special-icon').forEach(n=>n.remove());
      applyNormalCardBack(el2);
    }
  }

  // 彩虹卡：猜牌机制
  if(card.special==='rainbow'){
    card.flipped=true;

    sfxFlip();
    const el=$('board').children[index];
    el.classList.add('flipped','rainbow-blur');
    el.querySelector('.card-front').innerHTML='<span class="rainbow-q">?</span>';
    state.processing=true;
    showGuessModal(index);
    return;
  }
  card.flipped=true;
  // 幽灵卡翻开后：清除幽灵效果，变普通卡，并清理背面残留
  if(card.special==='ghost'){
    card.special=null;
    const gel=$('board').children[index];
    if(gel){
      gel.classList.remove('ghost');
      gel.querySelectorAll('.special-icon').forEach(n=>n.remove());
      applyNormalCardBack(gel);
    }
  }

  state.selected.push(index);
  sfxFlip();
  // 定时卡：开始倒计�?
  if(card.special==='timer'&&!state.timerCards[index]){
    startTimerForCard(index);
    const cardEl=$('board').children[index];
    cardEl.querySelectorAll('.timer-countdown').forEach(n=>n.remove());
    var _tov=document.createElement('div');_tov.className='timer-countdown';_tov.textContent='8';
    cardEl.appendChild(_tov);
  }
  const el=$('board').children[index];
  el.classList.add('flipped');
  const crop=CROPS.find(c=>c.id===card.type);
  let frontText=crop?cropImgTag(crop.id):'';
  if(card.special&&SPECIAL_ICONS[card.special])frontText+='<span class="special-icon">'+SPECIAL_ICONS[card.special]+'</span>';
  el.querySelector('.card-front').innerHTML=frontText;
  updateUI();
  if(state.selected.length===2&&!state.selected.some(i=>state.mines.has(i))){
    const tA=state.cards[state.selected[0]].type,tB=state.cards[state.selected[1]].type;
    if(tA!==tB){
      state.processing=true;
      setTimeout(()=>{
        const[a,b]=state.selected;
        state.cards[a].flipped=false;state.cards[b].flipped=false;
        const eA=$('board').children[a],eB=$('board').children[b];
        eA.classList.add('wrong');eB.classList.add('wrong');
        sfxWrong();
        setTimeout(()=>{
          [a,b].forEach(i=>{if(state.timerCards[i])cancelTimer(i)});
          swapFlipCardsInSelection([a,b]);
          state.selected=[];spendMoves(1);resetComboOnWrong();recordMistake();state.processing=false;
          // 完整重绘，确保特殊牌背面图标与卡背背景正确恢复
          renderBoard();
          updateUI();checkGameOver();
        },350);
      },500);
    }
  }
  if(state.selected.length===3){
    state.processing=true;
    setTimeout(()=>checkMatch(),350);
  }
}

function checkMatch(){
  const[a,b,c]=state.selected;
  const tA=state.cards[a].type,tB=state.cards[b].type,tC=state.cards[c].type;
  const isMatch=(tA===tB&&tB===tC);
  if(isMatch){
    sfxMatch();
    state.comboCount++;
    if(state.comboCount>1)sfxCombo();
    if(state.comboCount>state.maxCombo)state.maxCombo=state.comboCount;
    const multiplier=state.comboCount===1?1:state.comboCount===2?1.5:state.comboCount===3?2:state.comboCount>=4?3:1;
    const baseScore=100;
    const scoreGain=Math.floor(baseScore*multiplier);
    state.score+=scoreGain;
    let toEliminate=[a,b,c];
    // 星级目标按「成功三消次数」计，与关卡 min 次匹配
    state.cropMatched[tA]=(state.cropMatched[tA]||0)+1;
    toEliminate.forEach(idx=>{if(state.timerCards[idx])cancelTimer(idx)});
    const hadChain=toEliminate.some(idx=>state.cards[idx].special==='chain');
    toEliminate.forEach(idx=>{
      // 双面卡一对中若有一张被消除，另一张立即定型，避免后续单独翻转破坏可消性
      const card=state.cards[idx];
      if(card.special==='flip'||card.flipPairId){
        const partner=findFlipPartner(idx);
        if(partner){
          partner.special=null;
          partner.altType=null;
          partner.flipPairId=null;
        }
        card.flipPairId=null;
      }
      state.cards[idx].matched=true;
      state.cards[idx].special=null;
      const el=$('board').children[idx];
      if(el){el.classList.add('matched');spawnStars(el)}
    });
    showFloat($('board').children[b],'+'+scoreGain+(state.comboCount>1?' x'+state.comboCount:''));
    if(state.comboCount>0&&state.comboCount%3===0){
      state.movesLeft+=2;
      showFloatAt(' '+state.comboCount+'连击！+2步！',$('board'));
    }
    toEliminate.forEach(idx=>{unlockAdjacent(idx);clearPestAdjacent(idx)});
    toEliminate.forEach(idx=>{if(state.mines.has(idx)){state.mines.delete(idx);const el=$('board').children[idx];if(el)el.classList.remove('mine-selected')}});
    // 成功消除也推进种子发芽，避免完美通关时种子永不发芽导致卡死
    tickSeeds();
    setTimeout(()=>{
      state.selected=[];
      state.processing=false;
      rescueSoftlock();
      renderBoard();updateUI();
      if(hadChain){
        triggerChainFlips(toEliminate);
        return;
      }
      checkWin();
      checkGameOver();
      if(!state.gameActive)return;
    },450);
  }else{
    if(state.shieldActive){
      state.shieldActive=false;
      $('shieldHud').classList.remove('show');
      [a,b,c].forEach(idx=>{
        if(state.mines.has(idx)){state.mines.delete(idx);const el=$('board').children[idx];el.classList.remove('mine-selected');const ov=el.querySelector('.mine-overlay');if(ov)ov.remove();}
        if(state.cards[idx].flipped){state.cards[idx].flipped=false;const el=$('board').children[idx];el.classList.add('wrong');setTimeout(()=>{el.classList.remove('flipped','wrong');SPECIAL_TYPES.forEach(cls=>el.classList.remove(cls));el.querySelector('.card-front').textContent=''},350);}
      });
      showFloatAt('🛡️ 护盾抵消！',$('board'));
      setTimeout(()=>{state.selected=[];spendMoves(1);resetComboOnWrong();state.processing=false;renderBoard();updateUI();checkGameOver()},450);
    }else{
      const timerPenalty3=[a,b,c].filter(i=>state.cards[i].special==='timer').length;
      if(timerPenalty3>0){spendMoves(timerPenalty3);showFloatAt('⏰ 超时！-'+timerPenalty3+'步！',$('board'));}
      [a,b,c].forEach(i=>{if(state.timerCards[i])cancelTimer(i)});
      // 双面卡：匹配失败时成对翻转，保持可消数量
      swapFlipCardsInSelection([a,b,c]);
      sfxWrong();
      var hasMine=[a,b,c].some(i=>state.mines.has(i));
      [a,b,c].forEach(idx=>{
        if(state.mines.has(idx)){state.mines.delete(idx);const el=$('board').children[idx];el.classList.remove('mine-selected');const ov=el.querySelector('.mine-overlay');if(ov)ov.remove();}
        if(state.cards[idx].flipped){state.cards[idx].flipped=false;const el=$('board').children[idx];el.classList.add('wrong');setTimeout(()=>{el.classList.remove('flipped','wrong');SPECIAL_TYPES.forEach(cls=>el.classList.remove(cls));el.querySelector('.card-front').textContent=''},350);}
      });
      setTimeout(()=>{
        state.selected=[];
        if(hasMine){state.mineHits++;spendMoves(2);showFloatAt('💣 踩雷！-2步！',$('board'));}
        else{spendMoves(1);}
        resetComboOnWrong();recordMistake();state.processing=false;renderBoard();updateUI();checkGameOver();
      },450);
    }
  }
}

function swapFlipCard(idx){
  const card=state.cards[idx];
  if(!card||card.special!=='flip'||!card.altType)return false;
  const partner=findFlipPartner(idx);
  // 配对卡已消除或不存在时，不能单独翻转（否则数量不再是 3 的倍数）
  if(!partner){
    card.special=null;
    card.altType=null;
    card.flipPairId=null;
    showFloatAt('🔄 定型为当前作物',$('board').children[idx]||$('board'));
    return false;
  }
  const tmp=card.type;
  card.type=card.altType;
  card.altType=tmp;
  const tmp2=partner.type;
  partner.type=partner.altType;
  partner.altType=tmp2;
  showFloatAt('🔄 双面成对翻转！',$('board').children[idx]||$('board'));
  return true;
}

/** 一次失败结算里，每对双面卡只翻转一次（避免选中双方时翻两次变回原样） */
function swapFlipCardsInSelection(indices){
  const handled=new Set();
  indices.forEach(idx=>{
    if(handled.has(idx))return;
    const card=state.cards[idx];
    if(!card||card.special!=='flip')return;
    const partner=findFlipPartner(idx);
    handled.add(idx);
    if(partner)handled.add(partner.index);
    swapFlipCard(idx);
  });
}

function clearPestAdjacent(idx){
  const card=state.cards[idx];
  if(!card)return;
  const dirs=[[0,1],[0,-1],[1,0],[-1,0]];
  dirs.forEach(([dr,dc])=>{
    const nr=card.row+dr,nc=card.col+dc;
    if(nr>=0&&nr<state.rows&&nc>=0&&nc<state.cols){
      const ni=nr*state.cols+nc;
      if(state.cards[ni].special==='pest'){
        state.cards[ni].special=null;
        const nel=$('board').children[ni];
        if(nel){
          nel.classList.remove('pest');
          nel.querySelectorAll('.special-icon').forEach(n=>n.remove());
          applyNormalCardBack(nel);
        }
        showFloatAt('🐛 除虫！',nel||$('board'));
      }
    }
  });
}

function triggerChainFlips(fromIdxs){
  if(!state.gameActive){checkWin();checkGameOver();return;}
  const dirs=[[0,1],[0,-1],[1,0],[-1,0]];
  const toFlip=[];
  fromIdxs.forEach(idx=>{
    const card=state.cards[idx];
    if(!card)return;
    dirs.forEach(([dr,dc])=>{
      const nr=card.row+dr,nc=card.col+dc;
      if(nr<0||nr>=state.rows||nc<0||nc>=state.cols)return;
      const ni=nr*state.cols+nc;
      const n=state.cards[ni];
      if(!n||n.matched||n.flipped||n.special==='locked'||n.special==='pest')return;
      if(n.special==='seed'&&n.growIn>0)return;
      if(state.mines.has(ni))return;
      if(toFlip.indexOf(ni)<0)toFlip.push(ni);
    });
  });
  if(!toFlip.length){rescueSoftlock();checkWin();checkGameOver();return;}
  showFloatAt('🔗 连锁翻开！',$('board'));
  toFlip.slice(0,3).forEach(ni=>{
    const n=state.cards[ni];
    n.flipped=true;
    if(n.special==='ghost')n.special=null;
    if(n.special==='frozen'){n.special=null;n.frozenClicks=0;}
    if(n.special==='timer'&&!state.timerCards[ni])startTimerForCard(ni);
    state.selected.push(ni);
  });
  renderBoard();
  updateUI();
  if(state.selected.length===3){
    state.processing=true;
    setTimeout(()=>checkMatch(),350);
  }else{
    rescueSoftlock();
    checkWin();
    checkGameOver();
  }
}

function spendMoves(n){
  state.movesLeft-=n;
  tickSeeds();
  rescueSoftlock();
}

function tickSeeds(){
  let grew=false;
  state.cards.forEach(c=>{
    if(c.special==='seed'&&c.growIn>0&&!c.matched){
      c.growIn--;
      if(c.growIn<=0){
        c.special=null;
        c.growIn=0;
        grew=true;
        showFloatAt('🌱 发芽了！',$('board').children[c.index]||$('board'));
      }
    }
  });
  if(grew)renderBoard();
}

/** 当场上只剩无法点击的锁定/虫蛀/未发芽种子时强制解救，防止软锁 */
function rescueSoftlock(){
  if(!state.gameActive)return;
  const unmatched=state.cards.filter(c=>!c.matched);
  if(!unmatched.length)return;
  const clickable=unmatched.filter(c=>{
    if(c.special==='locked'||c.special==='pest')return false;
    if(c.special==='seed'&&c.growIn>0)return false;
    return true;
  });
  if(clickable.length>0)return;
  let freed=false;
  unmatched.forEach(c=>{
    if(c.special==='locked'||c.special==='pest'){
      c.special=null;freed=true;
    }else if(c.special==='seed'&&c.growIn>0){
      c.special=null;c.growIn=0;freed=true;
    }
  });
  if(freed)showFloatAt('🌾 田里松动了！',$('board'));
}

function unlockAdjacent(idx){
  const card=state.cards[idx];
  const dirs=[[0,1],[0,-1],[1,0],[-1,0]];
  dirs.forEach(([dr,dc])=>{
    const nr=card.row+dr,nc=card.col+dc;
    if(nr>=0&&nr<state.rows&&nc>=0&&nc<state.cols){
      const ni=nr*state.cols+nc;
      if(state.cards[ni].special==='locked'){
        state.cards[ni].special=null;
        const nel=$('board').children[ni];
        if(nel){
          nel.classList.remove('locked');
          nel.querySelectorAll('.special-icon').forEach(n=>n.remove());
          applyNormalCardBack(nel);
        }
        showFloatAt('🔓 解锁！',nel||$('board'));
      }
    }
  });
}


// ===== 连击重置 =====
function resetComboOnWrong(){
  if(state.comboCount>0){
    state.comboCount=0;
  }
}

// ===== 道具使用（商城库存） =====
function useItem(cropId){
  if(!state.gameActive||state.processing)return;
  if(!isItemUnlocked(cropId))return;
  ensureInventory();
  if((save.inventory[cropId]||0)<=0){
    showFloatAt('道具不足，请前往商城购买',$('itemList'));
    return;
  }
  const crop=CROPS.find(c=>c.id===cropId);
  if(!crop)return;
  sfxUseItem();
  switch(cropId){
    case'carrot':revealRandom(5,3000);break;
    case'tomato':autoMatchOne();break;
    case'corn':state.movesLeft+=5;showFloatAt('+5步数!',$('vMoves'));break;
    case'onion':sfxShield();state.shieldActive=true;$('shieldHud').classList.add('show');break;
    case'pepper':revealAll(3000);break;
    case'pumpkin':autoMatchOne();break;
    case'potato':shuffleUnflipped();break;
    case'strawberry':revealRandom(3,2000);break;
    case'eggplant':state.movesLeft+=3;showFloatAt('+3步数!',$('vMoves'));break;
    case'watermelon':autoMatchOne();break;
    case'cabbage':state.hintsLeft+=2;showFloatAt('💡 提示+2',$('btnHint')||$('board'));break;
    case'grape':pauseTimers(5000);break;
    case'cucumber':revealRandom(4,2500);break;
    case'mushroom':shuffleUnflipped();break;
    case'garlic':sfxShield();state.shieldActive=true;$('shieldHud').classList.add('show');break;
    case'peach':autoMatchOne();break;
    case'lemon':state.movesLeft+=4;showFloatAt('+4步数!',$('vMoves'));break;
    case'radish':revealRandom(6,2500);break;
  }
  save.inventory[cropId]--;
  writeSave();
  state.score+=50;
  renderItems();
  updateHomeUI();
  updateUI();
}

function shuffleUnflipped(){
  const idxs=[];
  const payloads=[];
  state.cards.forEach((c,i)=>{
    if(c.matched||c.flipped||state.selected.includes(i))return;
    idxs.push(i);
    payloads.push({type:c.type,special:c.special,altType:c.altType,growIn:c.growIn,frozenClicks:c.frozenClicks,flipPairId:c.flipPairId});
  });
  if(payloads.length<2){showFloatAt('没有可洗牌的卡',$('board'));return;}
  for(let i=payloads.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[payloads[i],payloads[j]]=[payloads[j],payloads[i]];}
  idxs.forEach((idx,k)=>{
    const p=payloads[k];
    const c=state.cards[idx];
    c.type=p.type;c.special=p.special;c.altType=p.altType;c.growIn=p.growIn;c.frozenClicks=p.frozenClicks||0;c.flipPairId=p.flipPairId||null;
  });
  // 地雷位置一并打乱到未翻开牌上
  const mineIdxs=[...state.mines].filter(i=>idxs.includes(i));
  mineIdxs.forEach(i=>state.mines.delete(i));
  const shuffledMineSlots=[...idxs];
  for(let i=shuffledMineSlots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffledMineSlots[i],shuffledMineSlots[j]]=[shuffledMineSlots[j],shuffledMineSlots[i]];}
  mineIdxs.forEach((_,k)=>{if(shuffledMineSlots[k]!=null)state.mines.add(shuffledMineSlots[k]);});
  showFloatAt('🔀 洗牌完成！',$('board'));
  renderBoard();
}

function pauseTimers(ms){
  state.timerPausedUntil=Date.now()+(ms||5000);
  showFloatAt('⏸️ 定时暂停 '+(ms/1000)+' 秒',$('board'));
}

// ===== 提示功能 =====
function useHint(){
  if(!state.gameActive||state.processing)return;
  if(state.hintsLeft<=0)return;
  state.hintsLeft--;
  sfxClick();
  updateUI();
  // 找一组可消除�?张相同牌，短暂高�?
  const flippedCards=state.cards.filter(c=>c.flipped&&!c.matched);
  let group=null;
  if(flippedCards.length>0){
    const targetType=flippedCards[0].type;
    const sameType=state.cards.filter(c=>c.type===targetType&&!c.matched&&!c.flipped);
    const needed=3-flippedCards.filter(c=>c.type===targetType).length;
    if(needed>0&&sameType.length>=needed){
      group=[...flippedCards.filter(c=>c.type===targetType),...sameType.slice(0,needed)];
    }
  }
  if(!group){
    const remaining=state.cards.filter(c=>{
      if(c.matched||c.flipped||state.mines.has(c.index))return false;
      if(c.special==='locked'||c.special==='pest')return false;
      if(c.special==='seed'&&c.growIn>0)return false;
      return true;
    });
    const byType={};
    remaining.forEach(c=>{if(!byType[c.type])byType[c.type]=[];byType[c.type].push(c)});
    for(const t in byType){if(byType[t].length>=3){group=byType[t].slice(0,3);break}}
  }
  if(!group){showFloatAt('没有可提示的组合',$('board'));return}
  const sid=sessionId;
  group.forEach(card=>{
    const el=$('board').children[card.index];
    el.classList.add('hint-reveal');
    const back=el.querySelector('.card-back');
    if(back){
      const hintE=document.createElement('span');
      hintE.className='hint-emoji';
      hintE.style.cssText='position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s;z-index:5;pointer-events:none';
      // 与翻牌使用同一套作物 PNG，避免 emoji 与图片不一致
      hintE.innerHTML=cropImgTag(card.type,'hint-crop-img');
      back.appendChild(hintE);
      setTimeout(()=>{hintE.style.opacity='0.85'},50);
    }
  });
  setTimeout(()=>{
    if(sid!==sessionId)return;
    group.forEach(card=>{
      const el=$('board').children[card.index];
      el.classList.remove('hint-reveal');
      const he=el.querySelector('.hint-emoji');
      if(he)he.remove();
    });
  },2000);
}

function revealRandom(count,dur){
  state.processing=true;
  const sid=sessionId;
  const hidden=state.cards.filter(c=>!c.matched&&!c.flipped);
  const picks=hidden.sort(()=>Math.random()-.5).slice(0,count);
  picks.forEach(card=>{

    card.flipped=true;
    const el=$('board').children[card.index];
    el.classList.add('flipped','hint-glow');
    const _c=CROPS.find(c=>c.id===card.type);el.querySelector('.card-front').innerHTML=cropImgTag(_c.id);
  });
  setTimeout(()=>{
    try{
      if(sid!==sessionId)return;
      picks.forEach(card=>{
        card.flipped=false;
        const el=$('board').children[card.index];
        el.classList.remove('flipped','hint-glow');
        el.querySelector('.card-front').innerHTML='';
      });
    }finally{
      state.processing=false;
    }
  },dur);
}

function autoMatchOne(){
  if(state.processing)return;
  state.processing=true;
  // 跳过锁定/虫蛀/未发芽种子/地雷，与手动翻牌规则一致
  const remaining=state.cards.filter(c=>{
    if(c.matched||c.flipped||state.mines.has(c.index))return false;
    if(c.special==='locked'||c.special==='pest')return false;
    if(c.special==='seed'&&c.growIn>0)return false;
    return true;
  });
  const byType={};
  remaining.forEach(c=>{if(!byType[c.type])byType[c.type]=[];byType[c.type].push(c)});
  let group=null;
  for(const t in byType){if(byType[t].length>=3){group=byType[t].slice(0,3);break}}
  if(!group){state.processing=false;showFloatAt('没有可消除的组合',$('board'));return}
  const sid=sessionId;
  const crop=CROPS.find(c=>c.id===group[0].type);
  if(!crop){state.processing=false;return;}
  group.forEach(card=>{
    card.flipped=true;
    const el=$('board').children[card.index];
    el.classList.add('flipped','hint-glow');
    el.querySelector('.card-front').innerHTML=cropImgTag(crop.id);
  });
  setTimeout(()=>{
    if(sid!==sessionId){state.processing=false;return;}
    const idxs=group.map(c=>c.index);
    group.forEach(card=>{
      if(card.special==='flip'||card.flipPairId){
        const partner=findFlipPartner(card.index);
        if(partner){partner.special=null;partner.altType=null;partner.flipPairId=null}
        card.flipPairId=null;
      }
      card.matched=true;
      card.special=null;
      const el=$('board').children[card.index];
      el.classList.add('matched');spawnStars(el);
    });
    idxs.forEach(idx=>{unlockAdjacent(idx);clearPestAdjacent(idx)});
    const matchedType=group[0].type;
    state.cropMatched[matchedType]=(state.cropMatched[matchedType]||0)+1;
    tickSeeds();
    state.score+=150;
    sfxMatch();
    setTimeout(()=>{
      if(sid!==sessionId)return;
      rescueSoftlock();
      state.processing=false;renderBoard();updateUI();checkWin();checkGameOver();
    },400);
  },800);
}

function revealAll(dur){
  state.processing=true;
  const sid=sessionId;
  const hidden=state.cards.filter(c=>!c.matched&&!c.flipped);
  hidden.forEach(card=>{
    card.flipped=true;
    const el=$('board').children[card.index];
    el.classList.add('flipped','hint-glow');
    const _c=CROPS.find(c=>c.id===card.type);el.querySelector('.card-front').innerHTML=cropImgTag(_c.id);
  });
  setTimeout(()=>{
    try{
      if(sid!==sessionId)return;
      hidden.forEach(card=>{
        card.flipped=false;
        const el=$('board').children[card.index];
        el.classList.remove('flipped','hint-glow');
        el.querySelector('.card-front').innerHTML='';
      });
    }finally{
      state.processing=false;
    }
  },dur);
}



// ===== 结束检�?=====
function checkWin(){
  if(state.cards.every(c=>c.matched)){
    state.gameActive=false;
    setTimeout(()=>showWin(),400);
  }
}
function checkGameOver(){
  if(state.movesLeft<=0&&!state.cards.every(c=>c.matched)){
    state.gameActive=false;
    setTimeout(()=>showLose(),350);
  }
}

function showWin(){
  cancelAllTimers();
  sfxWin();
  const lv=LEVELS[state.level];
  const stars=calcStarsFromObjectives(lv);
  if(state.level>=save.cleared)save.cleared=state.level+1;
  setLevelStars(state.level,stars);
  const coinReward=30+stars*20;
  save.coins=(save.coins||0)+coinReward;
  writeSave();
  updateStaminaUI();

  $('mcScore').textContent=state.score;
  $('mcMoves').textContent=state.movesLeft;
  $('mcCoins').textContent='+'+coinReward;
  $('mcStars').textContent='⭐'.repeat(stars)+'☆'.repeat(3-stars);
  $('winModal').classList.add('show');
}

function showLose(){
  cancelAllTimers();
  sfxLose();
  $('loseRemain').textContent=state.cards.filter(c=>!c.matched).length;
  refreshAdContinueButton();
  $('loseModal').classList.add('show');
}

function refreshAdContinueButton(){
  const btn=$('btnAdContinue');
  if(!btn||typeof FarmAds==='undefined')return;
  const dailyOk=FarmAds.canShow(save,'extra_moves');
  const levelOk=state.adContinuesThisLevel<AD_CONTINUE_PER_LEVEL;
  const leftLevel=AD_CONTINUE_PER_LEVEL-state.adContinuesThisLevel;
  btn.disabled=!dailyOk||!levelOk;
  if(!levelOk){
    btn.textContent='本关续关次数已用完';
  }else if(!dailyOk){
    btn.textContent=FarmAds.labelForButton(save,'extra_moves','🎬 看广告 +'+AD_EXTRA_MOVES+' 步');
  }else{
    btn.textContent='🎬 看广告 +'+AD_EXTRA_MOVES+' 步继续（本关剩'+leftLevel+'次）';
  }
}

async function onAdContinue(){
  if(typeof FarmAds==='undefined')return;
  if(state.adContinuesThisLevel>=AD_CONTINUE_PER_LEVEL){
    showFloatAt('本关续关次数已用完',$('loseModal'));
    return;
  }
  if(!FarmAds.canShow(save,'extra_moves')){
    showFloatAt('今日广告次数已达上限',$('loseModal'));
    refreshAdContinueButton();
    return;
  }
  sfxClick();
  const res=await FarmAds.showRewarded('extra_moves',save,()=>writeSave());
  if(!res.ok){
    if(res.reason==='limit')showFloatAt('今日广告次数已达上限',$('loseModal'));
    else if(res.reason!=='busy')showFloatAt('未看完广告，未获得奖励',$('loseModal'));
    refreshAdContinueButton();
    return;
  }
  state.adContinuesThisLevel++;
  state.movesLeft+=AD_EXTRA_MOVES;
  state.gameActive=true;
  state.processing=false;
  state.selected=[];
  $('loseModal').classList.remove('show');
  updateUI();
  renderBoard();
  showFloatAt('+'+AD_EXTRA_MOVES+' 步，继续加油！',$('vMoves')||$('board'));
}

function refreshAdStaminaButton(){
  const btn=$('btnAdStamina');
  if(!btn||typeof FarmAds==='undefined')return;
  tickStamina();
  const full=save.stamina>=save.maxStamina;
  const dailyOk=FarmAds.canShow(save,'stamina');
  btn.disabled=full||!dailyOk;
  if(full)btn.textContent='体力已满';
  else btn.textContent=FarmAds.labelForButton(save,'stamina','🎬 看广告 +1 体力');
}

async function onAdStamina(floatTarget){
  if(typeof FarmAds==='undefined')return;
  const tipAt=floatTarget||$('noStaminaModal')||$('shopList')||document.body;
  tickStamina();
  if(save.stamina>=save.maxStamina){
    showFloatAt('体力已满',tipAt);
    refreshAdStaminaButton();
    if($('shopModal')&&$('shopModal').classList.contains('show'))renderShop();
    return;
  }
  if(!FarmAds.canShow(save,'stamina')){
    showFloatAt('今日广告次数已达上限',tipAt);
    refreshAdStaminaButton();
    if($('shopModal')&&$('shopModal').classList.contains('show'))renderShop();
    return;
  }
  sfxClick();
  const res=await FarmAds.showRewarded('stamina',save,()=>writeSave());
  if(!res.ok){
    if(res.reason==='limit')showFloatAt('今日广告次数已达上限',tipAt);
    else if(res.reason!=='busy')showFloatAt('未看完广告，未获得奖励',tipAt);
    refreshAdStaminaButton();
    if($('shopModal')&&$('shopModal').classList.contains('show'))renderShop();
    return;
  }
  save.stamina=Math.min(save.maxStamina,save.stamina+1);
  if(save.stamina>=save.maxStamina)save.lastStaminaTime=Date.now();
  writeSave();
  updateStaminaUI();
  updateHomeUI();
  refreshAdStaminaButton();
  if($('shopModal')&&$('shopModal').classList.contains('show'))renderShop();
  showFloatAt('⚡ +1 体力！',tipAt);
  if(save.stamina>=STAMINA_COST&&$('noStaminaModal')&&$('noStaminaModal').classList.contains('show'))closeNoStamina();
}

async function onAdFreeCoins(){
  if(typeof FarmAds==='undefined')return;
  if(!FarmAds.canShow(save,'free_coins')){
    showFloatAt('今日广告次数已达上限',$('shopList'));
    renderShop();
    return;
  }
  sfxClick();
  const res=await FarmAds.showRewarded('free_coins',save,()=>writeSave());
  if(!res.ok){
    if(res.reason==='limit')showFloatAt('今日广告次数已达上限',$('shopList'));
    else if(res.reason!=='busy')showFloatAt('未看完广告，未获得奖励',$('shopList'));
    renderShop();
    return;
  }
  save.coins=(save.coins||0)+AD_FREE_COINS;
  writeSave();
  updateStaminaUI();
  updateHomeUI();
  renderShop();
  showFloatAt('🪙 +'+AD_FREE_COINS+' 金币！',$('shopList'));
}

// ===== 特效 =====
function spawnStars(el){
  if(!el)return;
  const rect=el.getBoundingClientRect(),boardRect=$('board').getBoundingClientRect();
  const cx=rect.left-boardRect.left+rect.width/2,cy=rect.top-boardRect.top+rect.height/2;
  for(let i=0;i<4;i++){
    const star=document.createElement('div');star.className='star-particle';star.textContent='✨';
    const angle=Math.random()*Math.PI*2,dist=20+Math.random()*30;
    star.style.setProperty('--dx',Math.cos(angle)*dist+'px');
    star.style.setProperty('--dy',Math.sin(angle)*dist+'px');
    star.style.left=cx+'px';star.style.top=cy+'px';
    $('board').appendChild(star);
    setTimeout(()=>star.remove(),700);
  }
}
function showFloat(el,text){
  if(!el)return;
  const rect=el.getBoundingClientRect(),boardRect=$('board').getBoundingClientRect();
  const ft=document.createElement('div');ft.className='float-text';ft.textContent=text;
  ft.style.left=(rect.left-boardRect.left+rect.width/2-20)+'px';
  ft.style.top=(rect.top-boardRect.top)+'px';
  $('board').appendChild(ft);
  setTimeout(()=>ft.remove(),900);
}
function showFloatAt(text,target){
  const ft=document.createElement('div');ft.className='float-text';ft.textContent=text;
  ft.style.position='fixed';
  if(target){
    const r=target.getBoundingClientRect();
    ft.style.left=r.left+'px';ft.style.top=r.top+'px';
  }else{ft.style.left='50%';ft.style.top='40%';ft.style.transform='translate(-50%,-50%)'}
  document.body.appendChild(ft);
  setTimeout(()=>ft.remove(),900);
}

// ===== 设置 =====
function openSettings(){
  $('setMusic').checked=musicOn;
  $('setSfx').checked=sfxOn;
  const exp=$('setExperience');
  if(exp)exp.checked=!!save.experienceMode;
  const tip=$('experienceTip');
  if(tip){
    tip.textContent=save.experienceMode
      ?('体验中 · 真实进度已通关 '+save.cleared+' 关')
      :'开启后可自由选择任意关卡（不消耗体力）';
  }
  renderSkinPicker();
  $('settingsModal').classList.add('show');
}
function closeSettings(){
  musicOn=$('setMusic').checked;
  sfxOn=$('setSfx').checked;
  save.music=musicOn;save.sfx=sfxOn;
  const exp=$('setExperience');
  if(exp){
    const want=exp.checked;
    if(want!==!!save.experienceMode)setExperienceMode(want);
  }
  // 关闭体验模式后可能锁皮肤
  if(!isSkinUnlocked(getActiveSkinId()))save.skin='spring';
  writeSave();
  applySkin();
  if(state.screen==='game')renderBoard();
  if(!musicOn)stopBGM();
  else if(state.screen==='game')startBGM();
  $('settingsModal').classList.remove('show');
  syncMusicButtons();
  if(state.screen==='level')renderLevelMap();
  updateHomeUI();
}

// 同步所有音乐按�?
function syncMusicButtons(){
  const icon=musicOn?'🎵':'🔇';
  const ids=['btnMusic','btnMusicLv','btnMusicGame'];
  ids.forEach(id=>{const el=$(id);if(el)el.textContent=icon});
}

// ===== 事件绑定 =====
function bindEvents(){
  // 主页
  $('btnStart').addEventListener('click',()=>{
    initAudio();sfxClick();
    tryStartLevel(save.cleared<LEVELS.length?save.cleared:LEVELS.length-1);
  });
  $('btnLevels').addEventListener('click',()=>{sfxClick();showLevels()});
  $('btnShop').addEventListener('click',()=>{initAudio();sfxClick();openShop()});
  $('btnSettings').addEventListener('click',()=>{initAudio();sfxClick();openSettings()});

  // 音乐按钮(三个屏幕)
  ['btnMusic','btnMusicLv','btnMusicGame'].forEach(id=>{
    const el=$(id);
    if(el)el.addEventListener('click',()=>{
      initAudio();
      musicOn=!musicOn;
      syncMusicButtons();
      if(!musicOn)stopBGM();else startBGM();
    });
  });

  // 游戏�?
  $('btnSettingsInGame').addEventListener('click',()=>{sfxClick();openSettings()});

  // 提示按钮
  $('btnHint').addEventListener('click',()=>{sfxClick();useHint()});

  // 重新开始按�?
  $('btnRestart').addEventListener('click',()=>{
    sfxClick();
    if(confirm('确定要重新开始本关吗？')){
      closeAllModals();
      startLevel(state.level);
    }
  });

  // 回到主页按钮
  $('btnHome').addEventListener('click',()=>{
    sfxClick();
    closeAllModals();
    goHome();
  });

  // 过关/失败
  $('btnNext').addEventListener('click',()=>{
    sfxClick();closeAllModals();
    const next=state.level+1;
    if(next<LEVELS.length)tryStartLevel(next);
    else{goHome();alert('恭喜通关所有关卡！🎉')}
  });
  $('btnRetry').addEventListener('click',()=>{sfxClick();closeAllModals();tryStartLevel(state.level)});
  const btnAdContinue=$('btnAdContinue');
  if(btnAdContinue)btnAdContinue.addEventListener('click',()=>onAdContinue());
  const btnAdStamina=$('btnAdStamina');
  if(btnAdStamina)btnAdStamina.addEventListener('click',()=>onAdStamina($('noStaminaModal')));
  const btnHomeAdStamina=$('btnHomeAdStamina');
  if(btnHomeAdStamina)btnHomeAdStamina.addEventListener('click',()=>{
    initAudio();
    onAdStamina($('btnHomeAdStamina'));
  });

  // 商城 & 体力
  $('btnShopLv').addEventListener('click',()=>{sfxClick();openShop()});
  $('btnShopGame').addEventListener('click',()=>{sfxClick();openShop()});
  $('btnItemShop').addEventListener('click',()=>{sfxClick();openShop()});
  $('btnGoShop').addEventListener('click',()=>{sfxClick();closeNoStamina();openShop()});

  // 底部折叠切换 - 按钮放在gameScreen底部，不受折叠影�?
  const bottomToggle=document.createElement('div');
  bottomToggle.className='bottom-toggle hidden';
  bottomToggle.id='bottomToggle';
  bottomToggle.textContent='▼';
  const gameScreen=document.getElementById('gameScreen');
  gameScreen.appendChild(bottomToggle);
  const bottomArea=document.querySelector('.game-bottom-bar');
  bottomToggle.addEventListener('click',()=>{
    if(!bottomArea)return;
    bottomArea.classList.toggle('collapsed');
    bottomToggle.textContent=bottomArea.classList.contains('collapsed')?'▲':'▼';
    // 重新计算棋盘大小
    setTimeout(()=>updateCellSize(),350);
  });

  // 窗口大小变化 & 移动端视口
  window.addEventListener('resize',()=>{
    if(state.screen==='game')updateCellSize();
  });
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize',()=>{
      if(state.screen==='game')updateCellSize();
    });
  }
}



// ===== 彩虹卡猜牌系�?=====
function showGuessModal(cardIndex){
  const card=state.cards[cardIndex];
  const lv=LEVELS[state.level];
  const activeCrops=CROPS.slice(0,lv.types);
  const modal=document.getElementById('guessModal');
  const grid=document.getElementById('guessGrid');
  grid.innerHTML='';
  activeCrops.forEach(crop=>{
    const btn=document.createElement('button');
    btn.className='guess-btn';
    // 与翻牌使用同一套作物 PNG，避免洋葱等图标不一致
    btn.innerHTML=cropImgTag(crop.id,'guess-crop-img')+'<span class="guess-name">'+crop.name+'</span>';
    btn.addEventListener('click',()=>handleGuess(cardIndex,crop.id));
    grid.appendChild(btn);
  });
  modal.classList.add('show');
}

function handleGuess(cardIndex,guessedType){
  const card=state.cards[cardIndex];
  const modal=document.getElementById('guessModal');
  modal.classList.remove('show');
  const el=$('board').children[cardIndex];
  if(guessedType===card.type){
    // 猜对了！显示真实类型，并转为普通牌（移除彩虹特殊属性）
    sfxMatch();
    card.special=null;
    const crop=CROPS.find(c=>c.id===card.type);
    el.querySelector('.card-front').innerHTML=cropImgTag(crop.id);
    el.classList.remove('rainbow-blur');
    el.classList.remove('rainbow');
    showFloatAt('🌈 猜对了！',el);
    state.selected.push(cardIndex);
    state.processing=false;
    updateUI();
    if(state.selected.length===3){
      setTimeout(()=>checkMatch(),350);
    }
  }else{
    // 猜错了！翻回去，扣步�?
    sfxWrong();
    const crop=CROPS.find(c=>c.id===card.type);
    const correctName=crop?crop.name:'未知';
    el.querySelector('.card-front').innerHTML='<span class="guess-result">'+correctName+'!</span>';
    el.classList.add('wrong');
    showFloatAt('猜错了！是'+correctName+' -1步',el);
    setTimeout(()=>{
      card.flipped=false;
      spendMoves(1);
      recordMistake();
      state.processing=false;
      // 完整重绘，恢复彩虹卡背面（避免角标/紫渐变残留）
      renderBoard();
      updateUI();
      checkGameOver();
    },800);
  }
}

// ===== 教学弹窗系统 =====
const TUTORIAL_DEFS={
  rainbow:{icon:'🌈',name:'彩虹卡',desc:'翻开后进入猜牌模式！从选项中选择你认为的作物类型，猜对才能继续，猜错扣1步！'},
  locked:{icon:'🔒',name:'锁定卡',desc:'无法直接翻开，需先消除相邻卡牌才能解锁。'},
  frozen:{icon:'❄️',name:'冻结卡',desc:'需要点击2次才能翻开，第一次破冰，第二次翻开。'},
  ghost:{icon:'👻',name:'幽灵卡',desc:'预览阶段不会翻开！始终隐藏，增加记忆难度。'},
  timer:{icon:'⏰',name:'定时卡',desc:'翻开后开始倒计时8秒，必须在超时前完成匹配，否则扣2步！'},
  mine:{icon:'💣',name:'地雷卡',desc:'覆盖在卡牌上的地雷！点击会选中但不翻开，如果三张牌匹配失败，扣2步（取代正常的1步）。匹配成功则无惩罚。'},
  flip:{icon:'🔄',name:'双面卡',desc:'双面卡成对出现。匹配失败时，一对卡会同时翻转正反面，棋盘上每种作物数量始终保持可三消。若配对卡已消除，剩余一张会定型为当前作物。'},
  seed:{icon:'🌱',name:'种子卡',desc:'需要等待若干次消除或消耗步数后发芽才能翻开匹配。成功三消与失误均会推进发芽。'},
  chain:{icon:'🔗',name:'连锁卡',desc:'成功消除后，会自动翻开相邻的卡牌，可能触发连续消除！'},
  pest:{icon:'🐛',name:'虫蛀卡',desc:'无法直接翻开。先在相邻格子成功三消，才能除虫解锁。'},
  fog:{icon:'🌫️',name:'雾天',desc:'本关起雾！预览时间很短，看清楚再开干。'},
};

function checkNewTutorials(lvIndex){
  const lv=LEVELS[lvIndex];
  const sc=lv.specialCards;
  const newOnes=[];
  if(sc){
    for(const type in sc){
      if(sc[type]<=0)continue;
      let firstAppear=true;
      for(let i=0;i<lvIndex;i++){
        const prevSc=LEVELS[i].specialCards;
        if(prevSc&&prevSc[type]>0){firstAppear=false;break}
      }
      if(firstAppear&&!shownTutorials.has(type)){
        newOnes.push(type);
      }
    }
  }
  // 地雷覆盖层教学
  if(lv.mines&&lv.mines>0){
    let firstMine=true;
    for(let i=0;i<lvIndex;i++){
      if(LEVELS[i].mines&&LEVELS[i].mines>0){firstMine=false;break}
    }
    if(firstMine&&!shownTutorials.has('mine')){
      newOnes.push('mine');
    }
  }
  // 雾天教学
  if(lv.fog){
    let firstFog=true;
    for(let i=0;i<lvIndex;i++){
      if(LEVELS[i].fog){firstFog=false;break}
    }
    if(firstFog&&!shownTutorials.has('fog'))newOnes.push('fog');
  }
  return newOnes;
}

function showTutorialModal(types,index){
  if(index>=types.length){
    // 全部教学完成
    const modal=document.getElementById('tutorialModal');
    if(modal)modal.classList.remove('show');
    startPreview();
    return;
  }
  const type=types[index];
  const def=TUTORIAL_DEFS[type];
  if(!def){showTutorialModal(types,index+1);return;}
  shownTutorials.add(type);
  const modal=document.getElementById('tutorialModal');
  const iconEl=document.getElementById('tutIcon');
  const nameEl=document.getElementById('tutName');
  const descEl=document.getElementById('tutDesc');
  const countEl=document.getElementById('tutCount');
  if(iconEl)iconEl.textContent=def.icon;
  if(nameEl)nameEl.textContent=def.name;
  if(descEl)descEl.textContent=def.desc;
  if(countEl)countEl.textContent='新卡牌 '+(index+1)+'/'+types.length;
  const btn=document.getElementById('tutBtn');
  if(btn){
    btn.onclick=()=>{sfxClick();showTutorialModal(types,index+1);};
  }
  modal.classList.add('show');
}

// ===== 定时卡系�?=====
function startTimerForCard(cardIndex){
  const sid=sessionId;
  state.timerCards[cardIndex]={timeLeft:8,interval:null};
  state.timerCards[cardIndex].interval=setInterval(()=>{
    if(sid!==sessionId){cancelTimer(cardIndex);return;}
    if(!state.timerCards[cardIndex])return;
    if(state.timerPausedUntil&&Date.now()<state.timerPausedUntil)return;
    state.timerCards[cardIndex].timeLeft--;
    // 更新显示
    const boardEl=$('board');
    if(boardEl&&boardEl.children[cardIndex]){
      const overlay=boardEl.children[cardIndex].querySelector('.timer-countdown');
      if(overlay)overlay.textContent=state.timerCards[cardIndex].timeLeft;
    }
    if(state.timerCards[cardIndex].timeLeft<=0){
      // 超时惩罚
      cancelTimer(cardIndex);
      if(state.processing||!state.gameActive)return;
      if(state.cards[cardIndex].flipped&&!state.cards[cardIndex].matched){
        spendMoves(2);
        sfxWrong();
        showFloatAt('⏰ 超时！-2步！',$('board'));
        // 翻回
        state.cards[cardIndex].flipped=false;
        const idx=state.selected.indexOf(cardIndex);
        if(idx>-1)state.selected.splice(idx,1);
        const el=$('board').children[cardIndex];
        if(el){
          el.classList.remove('flipped');
          el.querySelector('.card-front').innerHTML='';
          el.querySelectorAll('.timer-countdown').forEach(n=>n.remove());
        }
        updateUI();
        checkGameOver();
      }
    }
  },1000);
}

function cancelTimer(cardIndex){
  if(state.timerCards[cardIndex]){
    if(state.timerCards[cardIndex].interval){
      clearInterval(state.timerCards[cardIndex].interval);
    }
    delete state.timerCards[cardIndex];
  }
  const boardEl=$('board');
  if(boardEl&&boardEl.children[cardIndex]){
    boardEl.children[cardIndex].querySelectorAll('.timer-countdown').forEach(n=>n.remove());
  }
}

function cancelAllTimers(){
  for(const key in state.timerCards){
    if(state.timerCards[key].interval){
      clearInterval(state.timerCards[key].interval);
    }
  }
  state.timerCards={};
}

// ===== 初始�?=====
function init(){
  loadSave();
  tickStamina();
  musicOn=save.music!==false;
  sfxOn=save.sfx!==false;
  syncMusicButtons();
  updateHomeUI();
  bindEvents();
  startStaminaTimer();
  applySkin();
  showScreen('home');
}
init();
