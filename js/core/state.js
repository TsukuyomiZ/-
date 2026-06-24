window.Game = window.Game || {};

/* ========= 流程狀態 =========
 * run    : 一場遊戲的整體進度（生命、選擇的出身、目前在地圖第幾排）
 * battle : 當前戰鬥的暫時狀態（每次進入戰鬥會被 startBattle 重設）
 */
Game.state = {
  run: { hp:120, hpMax:120, qi:100, qiMax:100, origin:null, row:0 },
  battle: { phase:'player', enemy:null, isBoss:false, cards:{}, hand:[] },
};
