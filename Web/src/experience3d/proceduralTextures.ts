import * as THREE from "three";

function makeCanvas(w = 256, h = 256) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return c;
}

export function asphaltTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#2a2a2a";
  ctx.fillRect(0, 0, 512, 512);
  // noise
  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * 512, y = Math.random() * 512;
    const g = 30 + Math.random() * 40;
    ctx.fillStyle = `rgb(${g},${g},${g})`;
    ctx.fillRect(x, y, 2, 2);
  }
  // cracks
  ctx.strokeStyle = "rgba(0,0,0,0.4)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random()*512, Math.random()*512);
    ctx.lineTo(Math.random()*512, Math.random()*512);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 4);
  return t;
}

export function grassTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#3f6b3a";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6000; i++) {
    const x = Math.random()*512, y = Math.random()*512;
    const g = 40 + Math.random()*60;
    ctx.fillStyle = `rgb(${20+Math.random()*30},${g+40},${20+Math.random()*30})`;
    ctx.fillRect(x, y, 2, 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(8, 8);
  return t;
}

export function brickTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#8b5a3c";
  ctx.fillRect(0, 0, 512, 512);
  const bw = 64, bh = 32;
  for (let y = 0; y < 512; y += bh) {
    const offset = (Math.floor(y / bh) % 2) * (bw / 2);
    for (let x = -bw; x < 512 + bw; x += bw) {
      const xx = x + offset;
      ctx.fillStyle = `rgb(${120+Math.random()*40},${60+Math.random()*30},${40+Math.random()*20})`;
      ctx.fillRect(xx + 2, y + 2, bw - 4, bh - 4);
      ctx.strokeStyle = "#5a3a24";
      ctx.lineWidth = 2;
      ctx.strokeRect(xx + 2, y + 2, bw - 4, bh - 4);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return t;
}

export function metalTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, "#9ca3af");
  grad.addColorStop(0.5, "#6b7280");
  grad.addColorStop(1, "#9ca3af");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2000; i++) {
    const x = Math.random()*256, y = Math.random()*256;
    ctx.fillStyle = `rgba(255,255,255,${Math.random()*0.15})`;
    ctx.fillRect(x, y, 1, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
