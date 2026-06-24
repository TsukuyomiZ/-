window.Game = window.Game || {};

/* ========= 共用 UI 工具 =========
 * $        : document.getElementById 簡寫
 * showScene: 切換顯示中的場景（origin / reveal / map / event / rest / battle）
 */
(function(Game){
  const $ = id => document.getElementById(id);

  function showScene(name){
    document.querySelectorAll('.scene').forEach(s=>s.style.display='none');
    const el=$('scene-'+name);
    el.style.display='flex'; el.style.flexDirection='column';
    anime({targets:el,opacity:[0,1],duration:500,easing:'easeOutQuad'});
  }

  Game.ui = { $, showScene };
})(window.Game);
