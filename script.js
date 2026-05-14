function trackOrder() {
  let input = document.getElementById("trackInput").value.trim();
  let statusBox = document.getElementById("statusBox");
  let truck = document.getElementById("truck");

  if (input === "") {
    statusBox.innerHTML = "❗ Enter Tracking ID";
    return;
  }


  statusBox.innerHTML = "⏳ Tracking your order...";

  setTimeout(() => {

    let orders = {
      "FD123": 1,
      "FD456": 2,
      "FD789": 3,
      "FD999": 4
    };

    let level = orders[input.toUpperCase()];

    if (!level) {
      statusBox.innerHTML = "❌ Invalid Tracking ID";
      return;
    }

    let steps = [
      "📦 Order Placed",
      "🚚 Shipped",
      "🏃 Out for Delivery",
      "✅ Delivered"
    ];

    let output = "<h3>Status:</h3>";

    for (let i = 0; i < steps.length; i++) {
      if (i < level) {
        output += `<p style="color:lightgreen;">✔ ${steps[i]}</p>`;
      } else {
        output += `<p style="color:gray;">${steps[i]}</p>`;
      }
    }

    statusBox.innerHTML = output;

    
    moveTruckSmooth(level);

  }, 1500);
}



function moveTruckSmooth(level) {
  let truck = document.getElementById("truck");
  let positions = ["0%", "30%", "65%", "90%"];

  let i = 0;

  function stepMove() {
    if (i < level) {
      truck.style.left = positions[i];
      i++;
      setTimeout(stepMove, 800);
    }
  }

  stepMove();
}



document.addEventListener("mousemove", (e) => {
  let map = document.querySelector(".map-bg");

  let x = (e.clientX / window.innerWidth - 0.5) * 20;
  let y = (e.clientY / window.innerHeight - 0.5) * 20;

  map.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
});



let faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  faders.forEach(el => {
    let top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});