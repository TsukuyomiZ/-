window.Game = window.Game || {};
Game.scenes = Game.scenes || {};

/* ========= 戰鬥 =========
 * 對外：startBattle(敵人定義, 是否魔王) / breathe（吐納按鈕）/ runComplete（通關畫面）
 * 內部：意圖、出牌、效果結算、敵人行動、動畫特效、結束結算
 *
 * qi/qiMax 改住在 run，跨遭遇持續不重置。
 */
(function(Game){
  const { $, showScene } = Game.ui;
  const { run, battle } = Game.state;

  /* ----- 動畫特效 ----- */
  function floatText(x,y,t,c){ const s=$('stage'),f=document.createElement('div');
    f.className='float'; f.style.color=c; f.textContent=t; f.style.left=x+'px'; f.style.top=y+'px'; s.appendChild(f);
    anime({targets:f,translateY:[-6,-44],opacity:[1,0],duration:1050,easing:'easeOutQuad',complete:()=>f.remove()}); }
  function shake(sel){ anime({targets:sel,translateX:[0,-9,8,-6,4,0],duration:420,easing:'easeOutQuad'}); }
  function flash(el,c){ const o=document.createElement('div');
    Object.assign(o.style,{position:'absolute',inset:0,borderRadius:'14px',background:c,opacity:0,pointerEvents:'none'});
    el.style.position='relative'; el.appendChild(o);
    anime({targets:o,opacity:[.5,0],duration:380,easing:'easeOutQuad',complete:()=>o.remove()}); }

  /* ----- 泥湧粒子特效 ----- */
  function mudEffect(){
    const stage=$('stage');
    const cx=stage.clientWidth/2, cy=30;
    const COLORS=['#7a4f1c','#5c3610','#8B6914','#a06020','#6b3d0f','#c8a45a','#3d2408'];
    for(let i=0;i<28;i++){
      const p=document.createElement('div');
      const size=5+Math.random()*14;
      const angle=Math.random()*Math.PI*2;
      const dist=50+Math.random()*90;
      Object.assign(p.style,{
        position:'absolute', width:size+'px', height:size+'px',
        borderRadius: Math.random()>0.4 ? '50%' : '30% 70% 60% 40%',
        background:COLORS[Math.floor(Math.random()*COLORS.length)],
        left:cx+'px', top:cy+'px', pointerEvents:'none', zIndex:20,
      });
      stage.appendChild(p);
      anime({
        targets:p,
        translateX: Math.cos(angle)*dist,
        translateY: Math.sin(angle)*dist - 30,
        opacity:[1,0], scale:[1,0.2],
        duration:500+Math.random()*400,
        easing:'easeOutQuad',
        complete:()=>p.remove(),
      });
    }
    // 地面泥塊往上噴
    for(let i=0;i<10;i++){
      const p=document.createElement('div');
      const size=8+Math.random()*10;
      Object.assign(p.style,{
        position:'absolute', width:size+'px', height:size+'px',
        borderRadius:'40%', background:COLORS[Math.floor(Math.random()*COLORS.length)],
        left:(cx + (Math.random()-0.5)*60)+'px', top:'50px',
        pointerEvents:'none', zIndex:20,
      });
      stage.appendChild(p);
      anime({
        targets:p,
        translateY:[0,-60-Math.random()*40],
        translateX:(Math.random()-0.5)*40,
        opacity:[1,0], rotate:Math.random()*360,
        duration:600+Math.random()*300,
        easing:'easeOutQuad',
        complete:()=>p.remove(),
      });
    }
  }

  /* ----- 敵人意圖（依權重隨機） ----- */
  function pickIntent(e){
    const tot=e.atks.reduce((a,x)=>a+x.w,0); let r=Math.random()*tot;
    for(const a of e.atks){ if((r-=a.w)<=0) return {name:a.name,value:a.value}; }
    return {name:e.atks[0].name,value:e.atks[0].value};
  }

  function startBattle(def,isBoss){
    battle.cards=run.origin.skills; battle.hand=run.origin.order;
    battle.phase='player'; battle.isBoss=isBoss;
    // qi 住在 run，不在這裡重置，跨遭遇持續
    battle.enemy={ name:def.name, hp:def.hp, maxHp:def.maxHp, atks:def.atks, corrode:0, intent:null };
    battle.enemy.intent=pickIntent(battle.enemy);
    buildHand();
    $('log').textContent='你動，敵亦動——每個動作，牠都會還擊。';
    showScene('battle'); render();
  }

  /* ----- 技能效果結算 ----- */
  function applyEffect(eff){
    const e=battle.enemy;
    switch(eff.kind){
      case 'damage':       e.hp=Math.max(0,e.hp-eff.value);                        return {hit:eff.value};
      case 'recoverQi':    run.qi=Math.min(run.qiMax,run.qi+eff.value);             return {qi:eff.value};
      case 'recoverHp':    run.hp=Math.min(run.hpMax,run.hp+eff.value);             return {heal:eff.value};
      case 'recoverHpPct': {const v=Math.floor(run.hpMax*eff.value); run.hp=Math.min(run.hpMax,run.hp+v); return {heal:v};}
      case 'corrode':      e.corrode+=eff.value;                                    return {corrode:eff.value};
    }
  }

  function render(){
    const e=battle.enemy;
    $('enemyName').textContent=e.name;
    $('ehp').textContent=e.hp; $('emax').textContent=e.maxHp;
    anime({targets:'#hpFill',width:(e.hp/e.maxHp*100)+'%',duration:420,easing:'easeOutQuad'});
    const ip=$('intentPill');
    if(battle.phase==='win'||battle.phase==='lose') ip.style.display='none';
    else { ip.style.display=''; ip.textContent='意圖：'+e.intent.name+' '+e.intent.value; }
    $('corrodeTag').style.display=e.corrode>0?'':'none'; $('corrodeN').textContent=e.corrode;
    $('hp').textContent=run.hp; $('hpMax').textContent=run.hpMax;
    anime({targets:'#hpMeFill',width:(run.hp/run.hpMax*100)+'%',duration:420,easing:'easeOutQuad'});
    $('qi').textContent=run.qi; $('qiMax').textContent=run.qiMax;
    anime({targets:'#qiFill',width:(run.qi/run.qiMax*100)+'%',duration:420,easing:'easeOutQuad'});
    document.querySelectorAll('.card').forEach(c=>{
      const s=battle.cards[c.dataset.id], ok = run.qi>=s.cost && run.hp>s.hpCost;
      c.classList.toggle('disabled', !(battle.phase==='player'&&ok));
    });
    $('breatheBtn').disabled=battle.phase!=='player';
  }

  function buildHand(){
    const h=$('hand'); h.innerHTML='';
    battle.hand.forEach(id=>{ const s=battle.cards[id], el=document.createElement('div'); el.className='card'; el.dataset.id=id;
      const cost = s.hpCost? `${s.cost}內<span style="color:var(--hpme)"> ${s.hpCost}血</span>` : `${s.cost}`;
      el.innerHTML=`<div class="cost">${cost}</div><div class="cname">${s.name}</div>
        <div class="cdesc">${s.desc}</div><span class="ctag ${s.tag}">${s.tagTxt}</span>`;
      el.addEventListener('click',()=>playCard(id));
      h.appendChild(el);
    });
  }

  function playCard(id){
    if(battle.phase!=='player') return;
    const s=battle.cards[id];
    if(run.qi<s.cost || run.hp<=s.hpCost) return;
    run.qi-=s.cost; if(s.hpCost) run.hp-=s.hpCost;
    const w=$('stage').clientWidth;
    if(s.hpCost) floatText(w*0.5,42,'-'+s.hpCost+' 生命','#ff9bbd');
    if(id==='surge') mudEffect();
    s.effects.forEach(eff=>{ const r=applyEffect(eff);
      if(r.hit){ shake('#enemy'); flash($('enemy'),'rgba(214,51,108,.9)'); floatText(w*0.5,6,'-'+r.hit,'#ff9bbd'); }
      if(r.heal){ flash($('player'),'rgba(76,195,138,.22)'); floatText(w*0.5,6,'生命 +'+r.heal,'#7fe0a8'); }
      if(r.qi){ flash($('player'),'rgba(47,210,200,.22)'); floatText(w*0.5,6,'內力 +'+r.qi,'#7ff0e9'); }
      if(r.corrode){ floatText(w*0.5,6,'腐蝕 +'+r.corrode,'#bfe08a'); }
    });
    render();
    if(battle.enemy.hp<=0){ endBattle(true); return; }
    enemyAct();
  }

  function breathe(){
    if(battle.phase!=='player') return;
    run.qi=Math.min(run.qiMax,run.qi+15);
    floatText($('stage').clientWidth*0.5,6,'內力 +15','#7ff0e9');
    render();
    enemyAct();
  }

  function enemyAct(){
    battle.phase='busy'; render();
    const e=battle.enemy, w=$('stage').clientWidth;
    setTimeout(()=>{
      if(e.corrode>0){                       // 腐蝕先結算
        e.hp=Math.max(0,e.hp-3); e.corrode--;
        shake('#enemy'); floatText(w*0.5,6,'腐蝕 -3','#bfe08a'); render();
        if(e.hp<=0){ endBattle(true); return; }
      }
      anime({targets:'#enemy',translateY:[0,16,0],duration:500,easing:'easeInOutQuad'});
      setTimeout(()=>{
        const dmg=e.intent.value; run.hp=Math.max(0,run.hp-dmg);
        flash($('player'),'rgba(214,51,108,.35)'); shake('.player'); floatText(w*0.5,42,'-'+dmg+' 生命','#ff9bbd');
        $('log').textContent=e.name+'發動「'+e.intent.name+'」，造成 '+dmg+' 點傷害。';
        render();
        if(run.hp<=0){ endBattle(false); return; }
        e.intent=pickIntent(e);
        battle.phase='player'; render();
      },340);
    },260);
  }

  function endBattle(win){
    battle.phase=win?'win':'lose'; render();
    if(win){
      $('log').textContent=battle.enemy.name+'潰散成泥。';
      floatText($('stage').clientWidth*0.5,6,'勝','#c9ab6a');
      setTimeout(Game.scenes.map.afterEncounter,900);
    } else { gameOver(); }
  }

  /* ----- 結束畫面 ----- */
  function gameOver(){
    const ov=$('overlay'); ov.className='overlay lose';
    $('overTitle').textContent='歸　塵'; $('overSub').textContent='你的軀體再度化作淤泥，沉入初動的黑暗。';
    ov.style.display='flex'; anime({targets:ov,opacity:[0,1],duration:700,easing:'easeOutQuad'});
  }
  function runComplete(){
    const ov=$('overlay'); ov.className='overlay win';
    $('overTitle').textContent='世界初定'; $('overSub').textContent='你走完了這條遭遇之路，混沌之中，秩序悄然成形。';
    ov.style.display='flex'; anime({targets:ov,opacity:[0,1],duration:700,easing:'easeOutQuad'});
  }

  Game.scenes.battle = { startBattle, breathe, runComplete };
})(window.Game);
