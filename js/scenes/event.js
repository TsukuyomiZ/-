window.Game = window.Game || {};
Game.scenes = Game.scenes || {};

/* ========= 隨機事件 ========= */
(function(Game){
  const { $, showScene } = Game.ui;
  const { run } = Game.state;

  function enterEvent(ev){
    $('evTitle').textContent=ev.title;
    $('evText').textContent=ev.text;
    const box=$('evChoices'); box.innerHTML='';
    ev.choices.forEach(c=>{ const el=document.createElement('div'); el.className='choice'; el.style.setProperty('--accent','var(--blind,#a06ad0)');
      el.innerHTML=`<div class="cname" style="color:#c08ce8;font-size:1.05rem">${c.label}</div><div class="cworld">${c.sub}</div>`;
      el.addEventListener('click',()=>{ c.apply(run); Game.scenes.map.afterEncounter(); });
      box.appendChild(el);
    });
    showScene('event');
  }

  Game.scenes.event = { enterEvent };
})(window.Game);
