window.Game = window.Game || {};
Game.data = Game.data || {};

/* ========= 出身世界觀 ========= */
Game.data.ORIGINS = {
  china:{
    name:'中國世界觀', symbol:'☯', subtitle:'天地初開，陰陽化生',
    desc:'萬物由氣而生，陰陽交合，仙神、妖魔、人族共存於九州大地。天道循環不息，然而劫數將至，亂世之中，你將何去何從？',
    locked:false,
    narrative:'睜開眼，世界是一片漆黑，朦朧中，你看見了一名巨人，巨人拿著一把巨大的斧頭，他拿著這把斧頭往四周用力地劈，然後你見到一道裂縫，裂縫中透出的陽光耀眼的使你無法直視，你再度閉上了雙眼。',
    order:['swing','reshape','mud','surge'],
    skills:{
      swing:  {name:'揮擊', cost:15, hpCost:0, tag:'atk', tagTxt:'攻擊',
               desc:'造成 4 點傷害。', effects:[{kind:'damage',value:4}]},
      reshape:{name:'重塑', cost:0, hpCost:0, tag:'qi', tagTxt:'凝氣',
               desc:'回復 10 點內力。', effects:[{kind:'recoverQi',value:10}]},
      mud:    {name:'化泥', cost:10, hpCost:0, tag:'heal', tagTxt:'回復',
               desc:'回復最大生命 40% 的生命。', effects:[{kind:'recoverHpPct',value:0.4}]},
      surge:  {name:'泥湧', cost:40, hpCost:10, tag:'atk', tagTxt:'攻擊',
               desc:'消耗 10 生命。造成 15 點傷害，並使敵人腐蝕 2 層（之後每次行動受 3 傷害）。',
               effects:[{kind:'damage',value:15},{kind:'corrode',value:2}]},
    },
    map:[
      [{type:'battle',enemy:'worm'}],
      [{type:'event',event:'whisper'},{type:'rest'}],
      [{type:'battle',enemy:'worm'}],
      [{type:'rest'},{type:'event',event:'whisper'}],
      [{type:'boss',enemy:'mother'}],
    ],
  },
  greece:{
    name:'希臘世界觀', symbol:'Ω', subtitle:'諸神爭輝，英雄史詩',
    desc:'眾神居於奧林帕斯，掌控人間與命運。英雄與怪物並存，命運如織難以違抗。當神祇的傲慢引來災厄，你將成為神話的一部分。',
    locked:true,
  },
  nordic:{
    name:'北歐世界觀', symbol:'❄', subtitle:'諸神黃昏，命運終結',
    desc:'世界樹連接九界，諸神與巨人永恆對立。寒冬與戰火預示著諸神黃昏的降臨。當命運的鎖鏈斷裂，你能否改寫終焉的結局？',
    locked:true,
  },
};
