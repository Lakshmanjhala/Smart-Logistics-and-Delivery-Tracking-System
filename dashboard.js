
function logout() {
  window.location.href = "index.html";
}

window.onload = function () {

  
  let counters = document.querySelectorAll(".count");

  counters.forEach(counter => {
    let target = +counter.innerText;
    let count = 0;

    let interval = setInterval(() => {
      count += Math.ceil(target / 50);

      if (count >= target) {
        counter.innerText = target;
        clearInterval(interval);
      } else {
        counter.innerText = count;
      }
    }, 30);
  });

};