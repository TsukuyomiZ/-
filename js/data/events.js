window.Game = window.Game || {};
Game.data = Game.data || {};

/* ========= 事件資料 ========= */
Game.data.EVENTS = {
  whisper:{
    title:'迷霧中的低語',
    text:'濃霧裡漂著一道微弱的光點，伴隨難辨的低語。它似乎在等你靠近。',
    choices:[
      {label:'凝神聆聽', sub:'回復 20 生命', apply:r=>{ r.hp=Math.min(r.hpMax,r.hp+20); }},
      {label:'攫取那道光', sub:'賭一把', apply:r=>{
        if(Math.random()<0.5){ r.hpMax+=10; r.hp+=10; alert('微光融入你的軀體——最大生命 +10！'); }
        else { r.hp=Math.max(1,r.hp-15); alert('低語化為尖嘯——失去 15 生命。'); }
      }},
    ],
  },
};
