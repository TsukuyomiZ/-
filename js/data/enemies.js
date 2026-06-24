window.Game = window.Game || {};
Game.data = Game.data || {};

/* ========= 敵人資料 ========= */
Game.data.ENEMIES = {
  worm:{ name:'噬氣蟲', hp:24, maxHp:24,
         atks:[{name:'啃咬',value:8,w:3},{name:'用力啃咬',value:11,w:1}] },
  mother:{ name:'噬氣母蟲', hp:38, maxHp:38,
         atks:[{name:'撕咬',value:10,w:3},{name:'狂噬',value:16,w:1}] },
};
