const circleData = [
  { pct: 85, color: "#7c5cfc", label: "Design" },
  { pct: 72, color: "#43e97b", label: "Code" },
  { pct: 91, color: "#fc5c7d", label: "UX" },
  { pct: 68, color: "#f97316", label: "Speed" },
];

const R = 40,
  CIRC = 2 * Math.PI * R;

circleData.forEach((d) => {
  const wrap = document.createElement("div");
  wrap.className = "circle-item";

  const cwrap = document.createElement("div");
  cwrap.className = "circle-wrap";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "100");
  svg.setAttribute("height", "100");
  svg.className = "circle-svg";
  svg.setAttribute("viewBox", "0 0 100 100");

  const bg = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  bg.setAttribute("cx", "50");
  bg.setAttribute("cy", "50");
  bg.setAttribute("r", R);
  bg.setAttribute("stroke-width", "8");
  bg.className = "circle-bg";
  
  const prog = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  prog.setAttribute("cx", "50");
  prog.setAttribute("cy", "50");
  prog.setAttribute("r", R);
  prog.setAttribute("stroke-width", "8");
  prog.setAttribute("stroke", d.color);
  prog.className = "circle-prog";
  prog.style.strokeDasharray = CIRC;
  prog.style.strokeDashoffset = CIRC;
  prog.dataset.target = CIRC * (1 - d.pct / 100);
  svg.appendChild(bg);
  svg.appendChild(prog);
  cwrap.appendChild(svg);
  
  const txt = document.createElement("div");
  txt.className = "circle-text";
  txt.textContent = d.pct + "%";
  cwrap.appendChild(txt);
  wrap.appendChild(cwrap);
  
  const name = document.createElement("div");
  name.className = "circle-name";
  name.textContent = d.label;
  wrap.appendChild(name);
  document.getElementById("circles").appendChild(wrap);
});

const seg = document.getElementById("segTrack");
for (let i = 0; i < 10; i++) {
  const s = document.createElement("div");
  s.className = "seg" + (i < 7 ? " filled" : "");
  s.addEventListener("click", () => s.classList.toggle("filled"));
  seg.appendChild(s);
}

function animate() {
  document.querySelectorAll(".bar-fill[data-width]").forEach((el, i) => {
    el.style.width = "0%";
    setTimeout(
      () => {
        el.style.width = el.dataset.width;
      },
      100 + i * 100,
    );
  });

  document.querySelectorAll(".circle-prog").forEach((el, i) => {
    el.style.strokeDashoffset = CIRC;
    setTimeout(
      () => {
        el.style.strokeDashoffset = el.dataset.target;
      },
      200 + i * 150,
    );
  });
}

animate();
document.getElementById("replayBtn").addEventListener("click", animate);
