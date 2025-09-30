var num;
var stop = true;
var t;

function change() {
  var random = Math.floor(Math.random() * 100); // number 0–99
  num.innerHTML = random;
}

function stopstart() {
  if (stop) {
    stop = false;
    t = setInterval(change, 100); // keep changing every 0.1 sec
  } else {
    clearInterval(t);
    stop = true;
  }
}

window.onload = function () {
  num = document.getElementById("num");
};
