window.Game = window.Game || {};
Game.scenes = Game.scenes || {};

/* ========= 休息點 ========= */
(function(Game){
  const { $, showScene } = Game.ui;
  const { run } = Game.state;

  function enterRest(){
    $('restText').textContent='你在一灘溫潤的泥泉旁歇息，氣息在淤泥中緩緩沉澱。';
    const b=$('restBtn'); b.textContent='起身（回復 30 生命）';
    b.onclick=()=>{ run.hp=Math.min(run.hpMax,run.hp+30); Game.scenes.map.afterEncounter(); };
    showScene('rest');
  }

  Game.scenes.rest = { enterRest };
})(window.Game);
