// paint.js — semua lukisan kanvas: latar babak dan 20 jenis benda yang bisa berubah.

import { PANEL_W, PANEL_H, seededRandom } from "./scenes.js";

function circle(ctx, x, y, r, fill) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function glowDot(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
  g.addColorStop(0, color); g.addColorStop(1, "transparent");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x, y, r, color);
}

export function paintBackdrop(ctx, level, levelIndex) {
  const sky = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  sky.addColorStop(0, level.sky[0]); sky.addColorStop(1, level.sky[1]);
  rect(ctx, 0, 0, PANEL_W, PANEL_H, sky);
  // Bulan / matahari besar di pojok.
  glowDot(ctx, 492, 58, 26, level.glow);
  circle(ctx, 492, 58, 24, level.glow);
  // Siluet bukit berlapis.
  const rand = seededRandom(400 + levelIndex * 91);
  for (const [base, amp, alpha] of [[252, 46, 0.55], [300, 34, 0.8]]) {
    ctx.fillStyle = level.hill; ctx.globalAlpha = alpha; ctx.beginPath(); ctx.moveTo(0, PANEL_H);
    for (let x = 0; x <= PANEL_W; x += 40) ctx.lineTo(x, base - Math.abs(Math.sin(x * 0.013 + rand() * 2)) * amp);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  rect(ctx, 0, 372, PANEL_W, PANEL_H - 372, level.ground);
  // Jalan setapak berbatu.
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = "#ffffff22";
    ctx.beginPath(); ctx.ellipse(28 + i * 40, 404 + (i % 3) * 11, 15, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Dua untaian lampu gantung melengkung.
  for (const topY of [64, 118]) {
    ctx.strokeStyle = "#00000055"; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(-6, topY); ctx.quadraticCurveTo(PANEL_W / 2, topY + 58, PANEL_W + 6, topY - 8); ctx.stroke();
    for (let i = 0; i <= 12; i++) {
      const t = i / 12, x = (1 - t) * (1 - t) * -6 + 2 * (1 - t) * t * PANEL_W / 2 + t * t * (PANEL_W + 6);
      const y = (1 - t) * (1 - t) * topY + 2 * (1 - t) * t * (topY + 58) + t * t * (topY - 8);
      glowDot(ctx, x, y + 7, 4.5, ["#ffd93d", "#ff8fa3", "#6ef3ff", "#b8f26d"][i % 4]);
    }
  }
}

const PAINTERS = {
  lantern(ctx, it) {
    line(ctx, it.x, it.y - it.size, it.x, it.y - it.size * 0.55, "#0008", 2);
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.ellipse(it.x, it.y, it.size * 0.52, it.size * 0.66, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#00000044"; ctx.lineWidth = 2;
    for (const k of [-0.3, 0, 0.3]) { ctx.beginPath(); ctx.ellipse(it.x, it.y, it.size * Math.abs(k) + 3, it.size * 0.66, 0, 0, Math.PI * 2); ctx.stroke(); }
    rect(ctx, it.x - 8, it.y - it.size * 0.78, 16, 7, "#8a5a1d");
    line(ctx, it.x, it.y + it.size * 0.66, it.x, it.y + it.size * 0.95, it.color2, 4);
    ctx.fillStyle = "#fff"; ctx.font = `bold ${it.size * 0.55}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(it.glyph, it.x, it.y + 1);
  },
  stall(ctx, it) {
    rect(ctx, it.x - it.size * 0.8, it.y, it.size * 1.6, it.size * 0.95, "#8a5a3b");
    for (let i = 0; i < 4; i++) rect(ctx, it.x - it.size * 0.8 + i * it.size * 0.4, it.y - it.size * 0.62, it.size * 0.4, it.size * 0.34, i % 2 ? "#fff" : it.color);
    tri(ctx, it.x - it.size * 0.95, it.y - it.size * 0.28, it.x + it.size * 0.95, it.y - it.size * 0.28, it.x, it.y - it.size * 0.85, it.color);
    for (let i = 0; i < 3; i++) circle(ctx, it.x - it.size * 0.45 + i * it.size * 0.45, it.y + it.size * 0.32, it.size * 0.17, [it.color2, "#ffd93d", "#2ecc71"][i]);
  },
  tree(ctx, it) {
    rect(ctx, it.x - 5, it.y + it.size * 0.2, 10, it.size * 0.85, "#6b4423");
    circle(ctx, it.x, it.y - it.size * 0.35, it.size * 0.62, it.color === "#e63946" ? "#2f9e44" : it.color);
    circle(ctx, it.x - it.size * 0.45, it.y, it.size * 0.42, "#37b24d");
    circle(ctx, it.x + it.size * 0.45, it.y, it.size * 0.42, "#2b8a3e");
    for (const [dx, dy] of [[-0.3, -0.5], [0.25, -0.25], [0, 0.05], [-0.5, -0.05]])
      circle(ctx, it.x + dx * it.size, it.y + dy * it.size, 5, it.color2);
  },
  house(ctx, it) {
    rect(ctx, it.x - it.size * 0.7, it.y - it.size * 0.1, it.size * 1.4, it.size * 1.05, "#f1e3c6");
    tri(ctx, it.x - it.size * 0.88, it.y - it.size * 0.1, it.x + it.size * 0.88, it.y - it.size * 0.1, it.x, it.y - it.size * 0.95, it.color);
    rect(ctx, it.x - 8, it.y + it.size * 0.35, 16, it.size * 0.6, "#7a4a21");
    rect(ctx, it.x - it.size * 0.55, it.y + it.size * 0.18, 15, 15, it.color2);
    rect(ctx, it.x + it.size * 0.55 - 15, it.y + it.size * 0.18, 15, 15, "#ffe9a8");
    circle(ctx, it.x, it.y - it.size * 0.42, 7, "#fff");
  },
  boat(ctx, it) {
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.moveTo(it.x - it.size, it.y + it.size * 0.35); ctx.lineTo(it.x + it.size, it.y + it.size * 0.35);
    ctx.lineTo(it.x + it.size * 0.65, it.y + it.size * 0.85); ctx.lineTo(it.x - it.size * 0.65, it.y + it.size * 0.85);
    ctx.closePath(); ctx.fill();
    line(ctx, it.x, it.y + it.size * 0.35, it.x, it.y - it.size * 1.05, "#5d4030", 4);
    tri(ctx, it.x + 3, it.y - it.size * 1.0, it.x + 3, it.y + it.size * 0.25, it.x + it.size * 0.8 * it.flip, it.y + it.size * 0.25, "#ffffff");
    tri(ctx, it.x - 3, it.y - it.size * 0.8, it.x - 3, it.y + it.size * 0.25, it.x - it.size * 0.6 * it.flip, it.y + it.size * 0.25, it.color2);
  },
  kite(ctx, it) {
    tri(ctx, it.x, it.y - it.size * 0.9, it.x + it.size * 0.6, it.y, it.x, it.y + it.size * 0.9, it.color);
    tri(ctx, it.x, it.y - it.size * 0.9, it.x - it.size * 0.6, it.y, it.x, it.y + it.size * 0.9, it.color2);
    ctx.strokeStyle = "#ffffffaa"; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(it.x, it.y + it.size * 0.9);
    ctx.quadraticCurveTo(it.x + 18 * it.flip, it.y + it.size * 1.5, it.x - 6 * it.flip, it.y + it.size * 2.0); ctx.stroke();
    for (let i = 1; i <= 3; i++) circle(ctx, it.x + Math.sin(i * 2) * 12 * it.flip, it.y + it.size * (0.9 + i * 0.35), 4.5, it.color);
  },
  lamp(ctx, it) {
    line(ctx, it.x, it.y + it.size, it.x, it.y - it.size * 0.7, "#2b2b3a", 5);
    line(ctx, it.x, it.y - it.size * 0.7, it.x + 16 * it.flip, it.y - it.size * 0.7, "#2b2b3a", 5);
    glowDot(ctx, it.x + 16 * it.flip, it.y - it.size * 0.52, 9, it.color);
    circle(ctx, it.x + 16 * it.flip, it.y - it.size * 0.52, 8, "#fff7cc");
  },
  sign(ctx, it) {
    line(ctx, it.x, it.y + it.size, it.x, it.y - it.size * 0.2, "#6b4423", 6);
    rect(ctx, it.x - it.size * 0.75, it.y - it.size * 0.95, it.size * 1.5, it.size * 0.8, it.color);
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 3;
    ctx.strokeRect(it.x - it.size * 0.75 + 4, it.y - it.size * 0.95 + 4, it.size * 1.5 - 8, it.size * 0.8 - 8);
    ctx.fillStyle = "#fff"; ctx.font = `bold ${it.size * 0.62}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(it.glyph, it.x, it.y - it.size * 0.53);
  },
  umbrella(ctx, it) {
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.arc(it.x, it.y, it.size * 0.95, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = it.color2; ctx.beginPath();
    ctx.arc(it.x, it.y, it.size * 0.55, Math.PI, 0); ctx.closePath(); ctx.fill();
    line(ctx, it.x, it.y, it.x, it.y + it.size * 0.95, "#5d4030", 4);
    ctx.strokeStyle = "#5d4030"; ctx.lineWidth = 4; ctx.beginPath();
    ctx.arc(it.x + 7, it.y + it.size * 0.95, 7, Math.PI, 0, true); ctx.stroke();
  },
  balloon(ctx, it) {
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.ellipse(it.x, it.y - it.size * 0.35, it.size * 0.55, it.size * 0.68, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff66"; ctx.beginPath();
    ctx.ellipse(it.x - it.size * 0.2, it.y - it.size * 0.62, it.size * 0.16, it.size * 0.28, -0.5, 0, Math.PI * 2); ctx.fill();
    tri(ctx, it.x - 5, it.y + it.size * 0.32, it.x + 5, it.y + it.size * 0.32, it.x, it.y + it.size * 0.48, it.color2);
    ctx.strokeStyle = "#ffffff99"; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(it.x, it.y + it.size * 0.48);
    ctx.quadraticCurveTo(it.x + 12 * it.flip, it.y + it.size * 0.95, it.x, it.y + it.size * 1.4); ctx.stroke();
  },
  flag(ctx, it) {
    line(ctx, it.x, it.y + it.size, it.x, it.y - it.size, "#e8e3d5", 4);
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.moveTo(it.x, it.y - it.size);
    ctx.quadraticCurveTo(it.x + it.size * 0.55 * it.flip, it.y - it.size * 0.82, it.x + it.size * 1.05 * it.flip, it.y - it.size * 0.95);
    ctx.lineTo(it.x + it.size * 1.05 * it.flip, it.y - it.size * 0.45);
    ctx.quadraticCurveTo(it.x + it.size * 0.55 * it.flip, it.y - it.size * 0.32, it.x, it.y - it.size * 0.5);
    ctx.closePath(); ctx.fill();
    circle(ctx, it.x + it.size * 0.42 * it.flip, it.y - it.size * 0.68, 6, it.color2);
  },
  tent(ctx, it) {
    tri(ctx, it.x - it.size, it.y + it.size * 0.8, it.x + it.size, it.y + it.size * 0.8, it.x, it.y - it.size * 0.85, it.color);
    tri(ctx, it.x - it.size * 0.34, it.y + it.size * 0.8, it.x + it.size * 0.34, it.y + it.size * 0.8, it.x, it.y - it.size * 0.1, "#2b1a12");
    tri(ctx, it.x - it.size * 0.2, it.y - it.size * 0.62, it.x + it.size * 0.2, it.y - it.size * 0.62, it.x, it.y - it.size * 0.85, it.color2);
  },
  crate(ctx, it) {
    rect(ctx, it.x - it.size * 0.62, it.y - it.size * 0.2, it.size * 1.24, it.size * 1.05, "#b07d45");
    ctx.strokeStyle = "#7a5326"; ctx.lineWidth = 4;
    ctx.strokeRect(it.x - it.size * 0.62, it.y - it.size * 0.2, it.size * 1.24, it.size * 1.05);
    line(ctx, it.x - it.size * 0.62, it.y - it.size * 0.2, it.x + it.size * 0.62, it.y + it.size * 0.85, "#7a5326", 3);
    line(ctx, it.x + it.size * 0.62, it.y - it.size * 0.2, it.x - it.size * 0.62, it.y + it.size * 0.85, "#7a5326", 3);
    circle(ctx, it.x, it.y - it.size * 0.42, it.size * 0.3, it.color);
    circle(ctx, it.x - it.size * 0.4, it.y - it.size * 0.3, it.size * 0.22, it.color2);
    circle(ctx, it.x + it.size * 0.4, it.y - it.size * 0.3, it.size * 0.22, "#ffd93d");
  },
  jar(ctx, it) {
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.ellipse(it.x, it.y + it.size * 0.25, it.size * 0.55, it.size * 0.68, 0, 0, Math.PI * 2); ctx.fill();
    rect(ctx, it.x - it.size * 0.3, it.y - it.size * 0.62, it.size * 0.6, it.size * 0.3, it.color2);
    ctx.fillStyle = "#ffffff55"; ctx.beginPath();
    ctx.ellipse(it.x - it.size * 0.22, it.y + it.size * 0.1, it.size * 0.14, it.size * 0.34, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = `bold ${it.size * 0.5}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(it.glyph, it.x + 4, it.y + it.size * 0.3);
  },
  flower(ctx, it) {
    line(ctx, it.x, it.y + it.size * 0.9, it.x, it.y, "#2f9e44", 4);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      circle(ctx, it.x + Math.cos(a) * it.size * 0.42, it.y - it.size * 0.25 + Math.sin(a) * it.size * 0.42, it.size * 0.3, it.color);
    }
    circle(ctx, it.x, it.y - it.size * 0.25, it.size * 0.3, "#ffd93d");
    ctx.fillStyle = "#37b24d"; ctx.beginPath();
    ctx.ellipse(it.x + 12 * it.flip, it.y + it.size * 0.45, 13, 6, 0.6 * it.flip, 0, Math.PI * 2); ctx.fill();
  },
  bird(ctx, it) {
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.ellipse(it.x, it.y, it.size * 0.62, it.size * 0.44, -0.25 * it.flip, 0, Math.PI * 2); ctx.fill();
    circle(ctx, it.x + it.size * 0.55 * it.flip, it.y - it.size * 0.38, it.size * 0.3, it.color);
    tri(ctx, it.x + it.size * 0.8 * it.flip, it.y - it.size * 0.42, it.x + it.size * 0.8 * it.flip, it.y - it.size * 0.24,
      it.x + it.size * 1.15 * it.flip, it.y - it.size * 0.33, "#f59b23");
    circle(ctx, it.x + it.size * 0.62 * it.flip, it.y - it.size * 0.44, 3.5, "#111");
    ctx.fillStyle = it.color2; ctx.beginPath();
    ctx.ellipse(it.x - it.size * 0.08 * it.flip, it.y - it.size * 0.05, it.size * 0.42, it.size * 0.24, -0.5 * it.flip, 0, Math.PI * 2); ctx.fill();
    tri(ctx, it.x - it.size * 0.55 * it.flip, it.y, it.x - it.size * 1.05 * it.flip, it.y - it.size * 0.35,
      it.x - it.size * 0.95 * it.flip, it.y + it.size * 0.22, it.color2);
  },
  cloud(ctx, it) {
    ctx.fillStyle = "#ffffffdd";
    circle(ctx, it.x, it.y, it.size * 0.55, "#ffffffdd");
    circle(ctx, it.x - it.size * 0.55, it.y + 4, it.size * 0.4, "#ffffffdd");
    circle(ctx, it.x + it.size * 0.55, it.y + 4, it.size * 0.42, "#ffffffdd");
    rect(ctx, it.x - it.size * 0.85, it.y, it.size * 1.7, it.size * 0.42, "#ffffffdd");
  },
  star(ctx, it) {
    ctx.fillStyle = it.color2; ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? it.size * 0.45 : it.size;
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const px = it.x + Math.cos(a) * r, py = it.y + Math.sin(a) * r;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  },
  mountain(ctx, it) {
    tri(ctx, it.x - it.size * 1.15, it.y + it.size * 0.9, it.x + it.size * 1.15, it.y + it.size * 0.9, it.x, it.y - it.size * 1.1, it.color);
    tri(ctx, it.x - it.size * 0.34, it.y - it.size * 0.52, it.x + it.size * 0.34, it.y - it.size * 0.52, it.x, it.y - it.size * 1.1, "#ffffff");
  },
  window(ctx, it) {
    rect(ctx, it.x - it.size * 0.62, it.y - it.size * 0.85, it.size * 1.24, it.size * 1.7, "#5d4030");
    rect(ctx, it.x - it.size * 0.48, it.y - it.size * 0.7, it.size * 0.96, it.size * 1.4, it.color);
    line(ctx, it.x, it.y - it.size * 0.7, it.x, it.y + it.size * 0.7, "#5d4030", 5);
    line(ctx, it.x - it.size * 0.48, it.y, it.x + it.size * 0.48, it.y, "#5d4030", 5);
    circle(ctx, it.x + it.size * 0.22, it.y - it.size * 0.35, 7, "#fff7cc");
    rect(ctx, it.x - it.size * 0.72, it.y + it.size * 0.85, it.size * 1.44, 9, "#7a5326");
    for (let i = 0; i < 3; i++) circle(ctx, it.x - it.size * 0.4 + i * it.size * 0.4, it.y + it.size * 0.82, 6, it.color2);
  },
  wheel(ctx, it) {
    ctx.strokeStyle = it.color; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(it.x, it.y - it.size * 0.2, it.size * 0.95, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      const px = it.x + Math.cos(a) * it.size * 0.95, py = it.y - it.size * 0.2 + Math.sin(a) * it.size * 0.95;
      line(ctx, it.x, it.y - it.size * 0.2, px, py, "#ffffff88", 2);
      circle(ctx, px, py, 7, ["#ffd93d", "#ff8fa3", "#6ef3ff", "#b8f26d"][i % 4]);
    }
    circle(ctx, it.x, it.y - it.size * 0.2, 8, "#fff");
    line(ctx, it.x, it.y - it.size * 0.2, it.x - it.size * 0.6, it.y + it.size * 1.05, "#e8e3d5", 5);
    line(ctx, it.x, it.y - it.size * 0.2, it.x + it.size * 0.6, it.y + it.size * 1.05, "#e8e3d5", 5);
  },
};

Object.assign(PAINTERS, {
  cat(ctx, it) {
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.ellipse(it.x, it.y + it.size * 0.35, it.size * 0.62, it.size * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, it.x + it.size * 0.42 * it.flip, it.y - it.size * 0.28, it.size * 0.42, it.color);
    tri(ctx, it.x + it.size * 0.12 * it.flip, it.y - it.size * 0.55, it.x + it.size * 0.34 * it.flip, it.y - it.size * 0.95, it.x + it.size * 0.48 * it.flip, it.y - it.size * 0.5, it.color);
    tri(ctx, it.x + it.size * 0.55 * it.flip, it.y - it.size * 0.58, it.x + it.size * 0.85 * it.flip, it.y - it.size * 0.9, it.x + it.size * 0.82 * it.flip, it.y - it.size * 0.42, it.color);
    circle(ctx, it.x + it.size * 0.32 * it.flip, it.y - it.size * 0.32, 3.5, "#111");
    circle(ctx, it.x + it.size * 0.58 * it.flip, it.y - it.size * 0.32, 3.5, "#111");
    circle(ctx, it.x + it.size * 0.45 * it.flip, it.y - it.size * 0.16, 4, it.color2);
    ctx.strokeStyle = it.color; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath();
    ctx.moveTo(it.x - it.size * 0.55 * it.flip, it.y + it.size * 0.55);
    ctx.quadraticCurveTo(it.x - it.size * 1.05 * it.flip, it.y + it.size * 0.2, it.x - it.size * 0.95 * it.flip, it.y - it.size * 0.45);
    ctx.stroke();
  },
  clock(ctx, it) {
    circle(ctx, it.x, it.y, it.size * 0.78, "#5d4030");
    circle(ctx, it.x, it.y, it.size * 0.64, "#fff7e6");
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      circle(ctx, it.x + Math.cos(a) * it.size * 0.52, it.y + Math.sin(a) * it.size * 0.52, 2.6, "#8a5a1d");
    }
    line(ctx, it.x, it.y, it.x + it.size * 0.4 * it.flip, it.y - it.size * 0.3, "#2b2b3a", 5);
    line(ctx, it.x, it.y, it.x - it.size * 0.18 * it.flip, it.y - it.size * 0.5, it.color, 4);
    circle(ctx, it.x, it.y, 5, it.color2);
    tri(ctx, it.x - it.size * 0.5, it.y - it.size * 0.95, it.x + it.size * 0.5, it.y - it.size * 0.95, it.x, it.y - it.size * 1.3, it.color);
  },
  key(ctx, it) {
    ctx.strokeStyle = "#f2c14e"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(it.x - it.size * 0.42 * it.flip, it.y - it.size * 0.3, it.size * 0.34, 0, Math.PI * 2); ctx.stroke();
    line(ctx, it.x - it.size * 0.18 * it.flip, it.y - it.size * 0.08, it.x + it.size * 0.72 * it.flip, it.y + it.size * 0.62, "#f2c14e", 8);
    line(ctx, it.x + it.size * 0.42 * it.flip, it.y + it.size * 0.38, it.x + it.size * 0.72 * it.flip, it.y + it.size * 0.18, "#f2c14e", 7);
    line(ctx, it.x + it.size * 0.66 * it.flip, it.y + it.size * 0.58, it.x + it.size * 0.95 * it.flip, it.y + it.size * 0.38, "#f2c14e", 7);
    circle(ctx, it.x - it.size * 0.42 * it.flip, it.y - it.size * 0.3, 6, it.color);
  },
  gem(ctx, it) {
    tri(ctx, it.x - it.size * 0.7, it.y - it.size * 0.35, it.x + it.size * 0.7, it.y - it.size * 0.35, it.x, it.y + it.size * 0.85, it.color);
    tri(ctx, it.x - it.size * 0.7, it.y - it.size * 0.35, it.x, it.y - it.size * 0.35, it.x, it.y + it.size * 0.85, it.color2);
    tri(ctx, it.x - it.size * 0.7, it.y - it.size * 0.35, it.x - it.size * 0.3, it.y - it.size * 0.8, it.x + it.size * 0.3, it.y - it.size * 0.8, it.color2);
    tri(ctx, it.x + it.size * 0.7, it.y - it.size * 0.35, it.x + it.size * 0.3, it.y - it.size * 0.8, it.x - it.size * 0.3, it.y - it.size * 0.8, "#ffffff88");
    ctx.fillStyle = "#fff"; ctx.font = `bold ${it.size * 0.5}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✦", it.x, it.y - it.size * 0.05);
  },
  bell(ctx, it) {
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.moveTo(it.x - it.size * 0.62, it.y + it.size * 0.55);
    ctx.quadraticCurveTo(it.x - it.size * 0.55, it.y - it.size * 0.55, it.x, it.y - it.size * 0.72);
    ctx.quadraticCurveTo(it.x + it.size * 0.55, it.y - it.size * 0.55, it.x + it.size * 0.62, it.y + it.size * 0.55);
    ctx.closePath(); ctx.fill();
    rect(ctx, it.x - it.size * 0.72, it.y + it.size * 0.55, it.size * 1.44, it.size * 0.2, it.color2);
    circle(ctx, it.x, it.y + it.size * 0.92, it.size * 0.2, "#f2c14e");
    line(ctx, it.x, it.y - it.size * 0.72, it.x, it.y - it.size * 1.05, "#8a5a1d", 5);
    ctx.fillStyle = "#fff"; ctx.font = `bold ${it.size * 0.55}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(it.glyph, it.x, it.y + it.size * 0.05);
  },
});

export function paintItem(ctx, item) {
  ctx.save();
  ctx.shadowColor = "#00000055"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 4;
  PAINTERS[item.type](ctx, item);
  ctx.restore();
}

export function paintScene(ctx, level, levelIndex, items) {
  paintBackdrop(ctx, level, levelIndex);
  for (const item of items) paintItem(ctx, item);
}
