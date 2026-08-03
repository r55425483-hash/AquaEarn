const tg = window.Telegram.WebApp;
tg.expand();
document.getElementById("spinBtn").onclick = function(){
  let prizes = [1,5,10,20];
  let win = prizes[Math.floor(Math.random()*4)];
  document.getElementById("result").innerText = "You Won: " + win + " Points!";
}
