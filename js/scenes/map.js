window.Game = window.Game || {};
Game.scenes = Game.scenes || {};

/* ========= 遭遇之路（地圖） =========
 * showMap        : 依 run.row 繪製目前進度
 * afterEncounter : 一個節點結束後前進一排，走完則通關
 * enterNode      : 點擊節點時依類型分派到對應場景
 */
(function(Game){
  const { $, showScene } = Game.ui;
  const { ENEMIES, EVENTS, ORIGINS } = Game.data;
  const { run } = Game.state;

  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 中國風粒子：金色光塵上浮 + 梅花瓣飄落 */
  function spawnParticles(box){
    const layer = document.createElement('div'); layer.className = 'map-particles';
    const rnd = (a,b) => a + Math.random()*(b-a);
    for(let i=0;i<22;i++){
      const m = document.createElement('div'); m.className = 'mote';
      const s = rnd(2,6);
      m.style.left = rnd(0,100)+'%'; m.style.top = rnd(0,100)+'%';
      m.style.width = s+'px'; m.style.height = s+'px';
      m.style.setProperty('--dur', rnd(7,16)+'s');
      m.style.setProperty('--delay', (-rnd(0,14))+'s');
      m.style.setProperty('--dx', rnd(-34,34)+'px');
      layer.appendChild(m);
    }
    for(let i=0;i<10;i++){
      const p = document.createElement('div'); p.className = 'petal';
      p.style.left = rnd(0,100)+'%'; p.style.top = rnd(-30,10)+'%';
      p.style.setProperty('--dur', rnd(9,18)+'s');
      p.style.setProperty('--delay', (-rnd(0,16))+'s');
      p.style.setProperty('--dx', rnd(-70,70)+'px');
      p.style.setProperty('--fall', rnd(620,1000)+'px');
      layer.appendChild(p);
    }
    box.appendChild(layer);
  }

  /* 中國風印章圖徽（assets/icons）── 戰鬥(交劍)／魔王(鬼面)／事件(祥雲)／休息(亭水) */
  const ICON = {
    battle:'<img class="ic-img" src="assets/icons/battle.png" alt="">',
    boss:  '<img class="ic-img" src="assets/icons/boss.png" alt="">',
    event: '<img class="ic-img" src="assets/icons/event.png" alt="">',
    rest:  '<img class="ic-img" src="assets/icons/rest.png" alt="">'
  };
  const LABEL = { battle:'戰鬥', boss:'魔王', rest:'休息', event:'事件' };

  function nodeMarkup(type, sub){
    return `<div class="node-ring">
        <div class="node-medallion">${ICON[type]}</div>
        <span class="node-mark"></span>
      </div>
      <div class="node-plaque"><span class="nl">${LABEL[type]}</span><span class="ns">${sub}</span></div>`;
  }

  function buildLegend(){
    const lg = $('mapLegend'); if(!lg) return;
    lg.innerHTML = '';
    [['battle','戰鬥','刀光劍影，以命相搏'],
     ['event','事件','霧中際遇，吉凶未卜'],
     ['rest','休息','憩於亭泉，調養生息']].forEach(([t,name,desc])=>{
      const it = document.createElement('div'); it.className = 'legend-item'; it.dataset.type = t;
      it.innerHTML = `<span class="legend-ic">${ICON[t]}</span>
        <span class="legend-txt"><b>${name}</b><i>${desc}</i></span>`;
      lg.appendChild(it);
    });
  }

  function showMap(){
    $('mapHp').textContent=run.hp;
    $('mapHpMax').textContent=run.hpMax;
    buildLegend();

    const map=run.origin.map, box=$('map'); box.innerHTML='';

    // 標記目前世界觀（china 套用山水梅花背景圖）
    const worldKey = Object.keys(ORIGINS).find(k=>ORIGINS[k]===run.origin) || '';
    box.dataset.world = worldKey;

    // 飄動霧氣 + 前路霧障（頂端＝未知終局）
    ['f1','f2','f3'].forEach(c=>{ const f=document.createElement('div'); f.className='map-fog '+c; box.appendChild(f); });
    const topFog=document.createElement('div'); topFog.className='map-fog-top'; box.appendChild(topFog);

    // 中國風粒子特效
    if(worldKey==='china' && !reduceMotion) spawnParticles(box);

    // 水墨路徑軌道（column-reverse：第一排在底部＝起點）
    const track=document.createElement('div'); track.className='map-track';

    map.forEach((row,ri)=>{
      const rowEl=document.createElement('div'); rowEl.className='map-row';
      row.forEach((node)=>{
        const el=document.createElement('div'); el.className='node'; el.dataset.type=node.type;
        const status = ri<run.row?'done':(ri===run.row?'active':'lock');
        el.classList.add(status);
        const sub = node.type==='battle'||node.type==='boss' ? ENEMIES[node.enemy].name : LABEL[node.type];
        el.innerHTML = nodeMarkup(node.type, sub);
        if(status==='active'){
          el.setAttribute('role','button'); el.setAttribute('tabindex','0');
          el.setAttribute('aria-label', `${LABEL[node.type]}・${sub}`);
          el.addEventListener('click',()=>enterNode(node));
          el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); enterNode(node);} });
        }
        rowEl.appendChild(el);
      });
      track.appendChild(rowEl);
    });
    box.appendChild(track);
    showScene('map');
  }

  function afterEncounter(){
    run.row++;
    if(run.row>=run.origin.map.length) Game.scenes.battle.runComplete();
    else showMap();
  }

  function enterNode(node){
    if(node.type==='battle'||node.type==='boss') Game.scenes.battle.startBattle(ENEMIES[node.enemy], node.type==='boss');
    else if(node.type==='rest') Game.scenes.rest.enterRest();
    else if(node.type==='event') Game.scenes.event.enterEvent(EVENTS[node.event]);
  }

  Game.scenes.map = { showMap, afterEncounter };
})(window.Game);
