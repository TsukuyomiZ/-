window.Game = window.Game || {};
Game.scenes = Game.scenes || {};

/* ========= 世界觀選擇 + 技能揭示 ========= */
(function(Game){
  const { $, showScene } = Game.ui;
  const { ORIGINS } = Game.data;
  const { run } = Game.state;

  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 頂部圓形徽記（依文化） ---- */
  const EMBLEM = {
    china:`<svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".55"/>
        <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="2.5"/>
        <path d="M50 12a38 38 0 0 1 0 76 19 19 0 0 1 0-38 19 19 0 0 0 0-38z" fill="currentColor"/>
        <circle cx="50" cy="31" r="5.5" fill="#120a04"/>
        <circle cx="50" cy="69" r="5.5" fill="currentColor"/>
      </svg>`,
    greece:`<svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".55"/>
        <path d="M22 40 50 23 78 40Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
        <line x1="20" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="3"/>
        <line x1="22" y1="73" x2="78" y2="73" stroke="currentColor" stroke-width="3.5"/>
        <line x1="29" y1="45" x2="29" y2="71" stroke="currentColor" stroke-width="4"/>
        <line x1="43" y1="45" x2="43" y2="71" stroke="currentColor" stroke-width="4"/>
        <line x1="57" y1="45" x2="57" y2="71" stroke="currentColor" stroke-width="4"/>
        <line x1="71" y1="45" x2="71" y2="71" stroke="currentColor" stroke-width="4"/>
      </svg>`,
    nordic:`<svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".55"/>
        <g stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none">
          <g id="a"><line x1="50" y1="20" x2="50" y2="80"/>
            <path d="M50 30 42 24M50 30 58 24M50 50 41 44M50 50 59 44"/></g>
          <use href="#a" transform="rotate(60 50 50)"/>
          <use href="#a" transform="rotate(120 50 50)"/>
        </g>
      </svg>`
  };

  /* ---- 卡面手繪線稿場景（依文化） ---- */
  const ART = {
    china:`<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="150" cy="150" r="92" stroke-width="1" opacity=".22"/>
          <circle cx="150" cy="150" r="70" stroke-width="1" opacity=".14"/>
          <!-- coiling dragon -->
          <path d="M70 250C70 180 120 150 150 120c34-34 18-72-12-78-26-5-50 14-44 40" stroke-width="3" opacity=".8"/>
          <path d="M150 120c30 4 60 26 70 64 8 30-6 64-40 80" stroke-width="3" opacity=".8"/>
          <path d="M94 80c-10 8-12 22-4 32M86 86l-14-6M104 70l-2-16" stroke-width="2.4" opacity=".75"/>
          <path d="M150 120c-8 10-8 24 2 34M178 150c10 8 12 22 6 34M196 210c8 10 6 26-4 36" stroke-width="2" opacity=".5"/>
          <!-- clouds -->
          <path d="M40 196c10-12 30-10 34 4 14-6 26 6 18 18" stroke-width="2" opacity=".4"/>
          <path d="M226 130c12-10 30-4 30 10 14-2 22 12 10 20" stroke-width="2" opacity=".4"/>
          <!-- pagodas -->
          <g stroke-width="2.2" opacity=".85">
            <path d="M44 360h56M40 360l12-14h44l12 14M58 346v-14h32v14M62 332l8-12 8 12M52 392h40v-32H52z"/>
            <path d="M70 392v44"/>
            <path d="M198 372h64M194 372l12-16h48l12 16M214 356v-16h36v16M218 340l14-14 14 14M206 412h48v-40h-48z"/>
          </g>
          <path d="M30 432h240" stroke-width="1.5" opacity=".4"/>
        </g>
      </svg>`,
    greece:`<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <!-- lightning -->
          <path d="M232 40l-22 56 18 4-26 60" stroke-width="2.6" opacity=".75"/>
          <!-- temple -->
          <path d="M86 150 150 104 214 150Z" stroke-width="3" opacity=".9"/>
          <line x1="80" y1="156" x2="220" y2="156" stroke-width="4" opacity=".9"/>
          <g stroke-width="6" opacity=".85">
            <line x1="96" y1="162" x2="96" y2="300"/>
            <line x1="124" y1="162" x2="124" y2="300"/>
            <line x1="150" y1="162" x2="150" y2="300"/>
            <line x1="176" y1="162" x2="176" y2="300"/>
            <line x1="204" y1="162" x2="204" y2="300"/>
          </g>
          <line x1="78" y1="306" x2="222" y2="306" stroke-width="5" opacity=".9"/>
          <line x1="70" y1="320" x2="230" y2="320" stroke-width="3" opacity=".7"/>
          <!-- cliff steps -->
          <path d="M40 340h220M30 360h240M40 380h220" stroke-width="2" opacity=".5"/>
          <!-- sea -->
          <path d="M30 408h70M120 408h60M200 408h70M40 424h80M150 424h110" stroke-width="2" opacity=".45"/>
        </g>
      </svg>`,
    nordic:`<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="150" cy="150" r="98" stroke-width="1" opacity=".18"/>
          <!-- world tree -->
          <path d="M150 360V150" stroke-width="6" opacity=".85"/>
          <path d="M150 200c-30-6-58-26-74-58M150 200c30-6 58-26 74-58M150 168c-22-10-40-30-48-58M150 168c22-10 40-30 48-58M150 150c-14-14-22-36-22-62M150 150c14-14 22-36 22-62" stroke-width="3" opacity=".75"/>
          <path d="M76 142c-16-2-30-12-38-28M224 142c16-2 30-12 38-28M102 110c-12-6-20-18-22-34M198 110c12-6 20-18 22-34" stroke-width="2" opacity=".5"/>
          <!-- roots -->
          <path d="M150 360c-26 4-46 16-58 36M150 360c26 4 46 16 58 36M150 360c-8 18-26 30-50 36M150 360c8 18 26 30 50 36" stroke-width="2.6" opacity=".7"/>
          <!-- castle spires -->
          <g stroke-width="2.4" opacity=".8">
            <path d="M44 414v-40l8-14 8 14v40M120 414v-30l7-12 7 12v30M196 414v-44l8-14 8 14v44"/>
          </g>
          <path d="M24 416h252" stroke-width="1.5" opacity=".4"/>
          <!-- raven -->
          <path d="M214 88c10-8 18-6 24 2-8-2-14 0-18 8-2-8-10-10-18-6 4-6 8-6 12-4z" stroke-width="2" opacity=".8"/>
        </g>
      </svg>`
  };

  function buildOrigins(){
    const scene = $('scene-origin');
    scene.innerHTML = '';

    const stage = document.createElement('div'); stage.className = 'ws-stage';
    const sky = document.createElement('div'); sky.className = 'ws-sky';
    stage.appendChild(sky);

    const wrap = document.createElement('div'); wrap.className = 'ws-wrap';

    // Header
    const header = document.createElement('div'); header.className = 'ws-header';
    header.innerHTML = `
      <div class="ws-main-title">選擇起始世界觀</div>
      <div class="ws-sub-row">
        <span class="ws-arrow">→</span>
        <span>世界的法則將影響你的旅程與命運</span>
        <span class="ws-arrow">←</span>
        <span class="ws-compass" aria-hidden="true">✦</span>
        <span class="ws-arrow">→</span>
        <span>你將誕生於其中，並見證它的終焉</span>
        <span class="ws-arrow">←</span>
      </div>`;
    wrap.appendChild(header);

    // Cards
    const cardsEl = document.createElement('div'); cardsEl.className = 'ws-cards';
    ['china','greece','nordic'].forEach(k => {
      const o = ORIGINS[k];
      const card = document.createElement('div');
      card.className = 'ws-card' + (o.locked ? ' disabled' : '');
      card.dataset.world = k;
      card.setAttribute('role','button');
      card.setAttribute('tabindex', o.locked ? '-1' : '0');
      card.setAttribute('aria-label', `${o.name}${o.locked ? '（尚未開放）' : ''}`);
      card.setAttribute('aria-disabled', o.locked ? 'true' : 'false');
      card.innerHTML = `
        <div class="ws-card-bg"></div>
        <div class="ws-card-art">${ART[k]}</div>
        <div class="ws-card-veil"></div>
        <div class="ws-frame"></div>
        <div class="ws-corner tl"></div><div class="ws-corner tr"></div>
        <div class="ws-corner bl"></div><div class="ws-corner br"></div>
        <div class="ws-card-inner">
          <div class="ws-emblem">${EMBLEM[k]}</div>
          <div class="ws-card-name">${o.name}</div>
          <div class="ws-card-subtitle">${o.subtitle}</div>
          <div class="ws-card-divider"><span></span><i>◆</i><span></span></div>
          <div class="ws-card-desc">${o.desc}</div>
          <div class="ws-card-ornament">◆ &nbsp; ◆ &nbsp; ◆</div>
        </div>
        <div class="ws-hover-hint"><span>${o.locked ? '尚未開放' : '點擊選擇'}</span></div>
        <div class="ws-seal" aria-hidden="true">
          <div class="ws-seal-ring"></div><div class="ws-seal-mark">✦</div>
          <span class="ws-seal-txt">已選擇</span>
        </div>
        ${o.locked ? '<div class="ws-lock-badge">尚未開放</div>' : ''}`;
      if(!o.locked){
        card.addEventListener('click', e => cardClick(card, k, e));
        card.addEventListener('keydown', e => {
          if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); cardClick(card, k, e); }
        });
      }
      cardsEl.appendChild(card);
    });
    wrap.appendChild(cardsEl);

    // Footer
    const footer = document.createElement('div'); footer.className = 'ws-footer';
    footer.innerHTML = `<div class="ws-footer-line"></div>
      <span class="ws-diamond">◇</span>
      <span>選擇後將無法更改，請謹慎決定你的誕生之地。</span>
      <span class="ws-diamond">◇</span>
      <div class="ws-footer-line"></div>`;
    wrap.appendChild(footer);

    stage.appendChild(wrap);
    scene.appendChild(stage);
  }

  function cardClick(cardEl, k, e){
    // Block double-clicks
    if(cardEl.dataset.clicking) return;
    cardEl.dataset.clicking = '1';

    // 標記選擇狀態：選中卡片高亮，其餘淡出，讓使用者明確知道選了哪個世界
    const cards = cardEl.parentElement.querySelectorAll('.ws-card');
    cards.forEach(c => {
      c.classList.toggle('selected', c === cardEl);
      c.classList.toggle('dimmed', c !== cardEl);
      c.style.pointerEvents = 'none';
    });

    if(reduceMotion){ setTimeout(()=>chooseOrigin(k), 520); return; }

    const rect = cardEl.getBoundingClientRect();
    const rx = (e && e.clientX) ? e.clientX - rect.left : rect.width / 2;
    const ry = (e && e.clientY) ? e.clientY - rect.top  : rect.height / 2;

    // Ripple from click point
    const ripple = document.createElement('div');
    Object.assign(ripple.style,{
      position:'absolute', width:'10px', height:'10px', borderRadius:'50%',
      background:'rgba(201,171,106,.75)', left:rx+'px', top:ry+'px',
      transform:'translate(-50%,-50%)', pointerEvents:'none', zIndex:20,
    });
    cardEl.appendChild(ripple);
    anime({ targets:ripple, scale:[0,20], opacity:[.75,0], duration:700,
            easing:'easeOutQuad', complete:()=>ripple.remove() });

    // Card glow flash
    anime({ targets:cardEl,
            boxShadow:['0 0 0 rgba(201,171,106,0)','0 0 60px rgba(201,171,106,.55)','0 0 24px rgba(201,171,106,.3)'],
            duration:700, easing:'easeOutQuad' });

    setTimeout(()=>chooseOrigin(k), 720);
  }

  function chooseOrigin(k){
    const o = ORIGINS[k]; run.origin = o;
    $('revealText').textContent = o.narrative;
    const list = $('skillList'); list.innerHTML = '';
    o.order.forEach(id=>{
      const s = o.skills[id]; const el = document.createElement('div'); el.className = 'skill';
      const cost = s.hpCost ? `${s.cost} 內・${s.hpCost} 生命` : `${s.cost} 內`;
      el.innerHTML = `<div class="sk-cost">${cost}</div><div class="sk-name">${s.name}</div><div class="sk-desc">${s.desc}</div>`;
      list.appendChild(el);
    });
    $('enterBtn').onclick = ()=>{ run.row=0; Game.scenes.map.showMap(); };
    showScene('reveal');
  }

  Game.scenes.origin = { buildOrigins };
})(window.Game);
