window.Game = window.Game || {};

/* ========= 啟動入口 ========= */
(function(Game){
  const { $, showScene } = Game.ui;

  Game.scenes.origin.buildOrigins();
  $('breatheBtn').addEventListener('click', Game.scenes.battle.breathe);
  showScene('origin');
})(window.Game);
