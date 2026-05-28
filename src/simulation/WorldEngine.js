import { getProfessionObjects } from '../data/professionObjects.js';

const VP_Y_RATIO = 0.40; // vanishing point Y as fraction of canvas height

function project(wx, wz, W, H) {
  const vpY = H * VP_Y_RATIO;
  const screenX = W / 2 + wx * W * 0.42 * (0.35 + wz * 0.65);
  const screenY = vpY + wz * (H - vpY) * 0.88;
  const scale = 0.32 + wz * 0.68;
  return { x: screenX, y: screenY, scale };
}

function seededRand(seed) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

export default class WorldEngine {
  constructor(canvasEl, professionId, theme, onObjectClick) {
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.professionId = professionId;
    this.theme = theme;
    this.onObjectClick = onObjectClick;
    this.objects = [];
    this.npcs = [];
    this.sceneObjects = [];
    this.sceneNpcs = [];
    this.animFrame = null;
    this.pulse = 0;
    this.highlightedObjectId = null;
    this.hoveredObjectId = null;
    this.professionData = null;

    this._clickBound = this._handleClick.bind(this);
    this._moveBound = this._handleMouseMove.bind(this);
    this.canvas.addEventListener('click', this._clickBound);
    this.canvas.addEventListener('mousemove', this._moveBound);
  }

  loadProfession(professionId) {
    this.professionId = professionId;
    this.professionData = getProfessionObjects(professionId);
    this.objects = this.professionData.objects || [];
    this.npcs = this.professionData.npcs || [];
    this.generateLayout();
  }

  generateLayout() {
    const deskSlots = [
      { wx: -0.50, wz: 0.22 },
      { wx:  0.00, wz: 0.22 },
      { wx:  0.50, wz: 0.22 },
      { wx: -0.30, wz: 0.62 },
      { wx:  0.30, wz: 0.62 },
    ];
    const npcSlots = [
      { wx: -0.50, wz: 0.36 },
      { wx:  0.50, wz: 0.36 },
      { wx:  0.30, wz: 0.76 },
    ];

    this.sceneObjects = this.objects.slice(0, deskSlots.length).map((obj, i) => ({
      ...obj,
      wx: deskSlots[i].wx,
      wz: deskSlots[i].wz,
      // Pre-generate monitor screen lines so render() is deterministic
      _screenLines: Array.from({ length: 6 }, (_, j) => ({
        w: 0.35 + seededRand(i * 13 + j) * 0.5,
        color: seededRand(i * 7 + j) > 0.7 ? '#4AE88A' : '#5AA8E8',
      })),
    }));

    this.sceneNpcs = this.npcs.slice(0, npcSlots.length).map((npc, i) => ({
      ...npc,
      wx: npcSlots[i].wx,
      wz: npcSlots[i].wz,
    }));
  }

  startRenderLoop() {
    const loop = (ts) => {
      this.pulse = Math.sin(ts / 700) * 0.5 + 0.5;
      this.render();
      this.animFrame = requestAnimationFrame(loop);
    };
    this.animFrame = requestAnimationFrame(loop);
  }

  stopRenderLoop() {
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    this.animFrame = null;
  }

  setTheme(t) { this.theme = t; }
  setHighlight(id) { this.highlightedObjectId = id; }

  render() {
    const { ctx } = this;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);
    this._drawCeiling(W, H);
    this._drawWindowWall(W, H);
    this._drawFloor(W, H);
    this._drawDepthSorted(W, H);
  }

  // ─── CEILING ──────────────────────────────────────────────────────────────
  _drawCeiling(W, H) {
    const { ctx } = this;
    const vpY = H * VP_Y_RATIO;
    const ceilH = vpY * 0.28;

    const g = ctx.createLinearGradient(0, 0, 0, ceilH);
    g.addColorStop(0, '#CECEC8');
    g.addColorStop(1, '#E0E0DA');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, ceilH);

    // Pendant lights
    [0.22, 0.5, 0.78].forEach((rx) => {
      const lx = W * rx;
      const wireY = ceilH;
      ctx.strokeStyle = '#1A1A1A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx, wireY);
      ctx.stroke();

      // Shade
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.ellipse(lx, wireY, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Warm glow on ceiling
      const glow = ctx.createRadialGradient(lx, wireY + 4, 0, lx, wireY + 4, 60);
      glow.addColorStop(0, 'rgba(255,240,180,0.22)');
      glow.addColorStop(1, 'rgba(255,240,180,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(lx - 60, wireY - 10, 120, 80);
    });
  }

  // ─── WINDOW WALL ──────────────────────────────────────────────────────────
  _drawWindowWall(W, H) {
    const { ctx } = this;
    const vpY = H * VP_Y_RATIO;
    const wallTop = H * 0.072;
    const wallH = vpY - wallTop;

    // Wall base
    ctx.fillStyle = '#D8D6D0';
    ctx.fillRect(0, wallTop, W, wallH);

    const cols = 3;
    const margin = W * 0.04;
    const totalW = W - margin * 2;
    const colW = totalW / cols;
    const pillarW = colW * 0.10;
    const winW = colW - pillarW;
    const winTop = wallTop + wallH * 0.06;
    const winH = wallH * 0.88;
    const rows = 3;
    const rowH = winH / rows;
    const fw = 3.5; // frame width

    for (let col = 0; col < cols; col++) {
      const wx0 = margin + col * colW + pillarW * 0.5;

      // Exterior sky
      const sky = ctx.createLinearGradient(0, winTop, 0, winTop + winH);
      sky.addColorStop(0, '#A8C4D4');
      sky.addColorStop(0.55, '#C0D8E8');
      sky.addColorStop(1, '#C8D8DC');
      ctx.fillStyle = sky;
      ctx.fillRect(wx0, winTop, winW, winH);

      // Brick building visible outside
      ctx.save();
      ctx.globalAlpha = 0.38;
      for (let r = 0; r < rows; r++) {
        const offset = r % 2 === 0 ? 0 : winW / 14;
        for (let b = 0; b < 7; b++) {
          const bw = winW / 7 - 3;
          const bh = rowH * 0.32;
          ctx.fillStyle = `hsl(${15 + seededRand(col * 100 + r * 20 + b) * 15}, 38%, ${48 + seededRand(col * 50 + r * 10 + b) * 12}%)`;
          ctx.fillRect(wx0 + b * (winW / 7) + offset + 1.5, winTop + r * rowH + 5, bw, bh);
        }
      }
      ctx.restore();

      // Metal frames
      ctx.fillStyle = '#1C1C1C';
      // Outer
      ctx.fillRect(wx0, winTop, winW, fw);
      ctx.fillRect(wx0, winTop + winH - fw, winW, fw);
      ctx.fillRect(wx0, winTop, fw, winH);
      ctx.fillRect(wx0 + winW - fw, winTop, fw, winH);
      // Horizontal dividers
      for (let r = 1; r < rows; r++) {
        ctx.fillRect(wx0, winTop + r * rowH - fw / 2, winW, fw);
      }
      // Vertical dividers (2 per window)
      [1 / 3, 2 / 3].forEach((t) => {
        ctx.fillRect(wx0 + winW * t - fw / 2, winTop, fw, winH);
      });

      // Concrete column between windows
      if (col < cols - 1) {
        ctx.fillStyle = '#B8B6B0';
        ctx.fillRect(wx0 + winW, wallTop, pillarW, wallH);
        // Column highlight
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(wx0 + winW, wallTop, pillarW * 0.25, wallH);
      }
    }

    // Wall-floor junction
    ctx.fillStyle = '#9A9890';
    ctx.fillRect(0, vpY - 3, W, 5);
  }

  // ─── FLOOR ────────────────────────────────────────────────────────────────
  _drawFloor(W, H) {
    const { ctx } = this;
    const vpY = H * VP_Y_RATIO;

    const fg = ctx.createLinearGradient(0, vpY, 0, H);
    fg.addColorStop(0, '#B89060');
    fg.addColorStop(0.45, '#C8A070');
    fg.addColorStop(1, '#B88858');
    ctx.fillStyle = fg;
    ctx.fillRect(0, vpY, W, H - vpY);

    // Plank lines converging to vanishing point
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = '#8A6040';
    ctx.lineWidth = 1;

    const vpX = W / 2;
    const numDepth = 14;
    for (let i = 0; i <= numDepth; i++) {
      const bx = (i / numDepth) * W;
      ctx.beginPath();
      ctx.moveTo(vpX, vpY);
      ctx.lineTo(bx, H);
      ctx.stroke();
    }

    const numPlanks = 12;
    for (let i = 1; i <= numPlanks; i++) {
      const t = i / numPlanks;
      const y = vpY + t * (H - vpY);
      const spread = t;
      ctx.beginPath();
      ctx.moveTo(vpX - spread * W * 0.72, y);
      ctx.lineTo(vpX + spread * W * 0.72, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ─── DEPTH-SORTED OBJECTS + NPCS ─────────────────────────────────────────
  _drawDepthSorted(W, H) {
    const items = [
      ...this.sceneObjects.map((o) => ({ kind: 'desk', data: o, wz: o.wz })),
      ...this.sceneNpcs.map((n) => ({ kind: 'npc', data: n, wz: n.wz + 0.12 })),
    ].sort((a, b) => a.wz - b.wz);

    items.forEach(({ kind, data }) => {
      const pos = project(data.wx, data.wz, W, H);
      if (kind === 'desk') this._drawDesk(data, pos);
      else this._drawCharacter(data, pos);
    });
  }

  // ─── DESK ─────────────────────────────────────────────────────────────────
  _drawDesk(obj, { x: cx, y: cy, scale }) {
    const { ctx } = this;
    const isHL = this.highlightedObjectId === obj.id;
    const s = scale;

    const dW = 110 * s;
    const dH = 16 * s; // desk thickness (side face)
    const dD = 44 * s; // desk top depth
    const x = cx - dW / 2;
    const topY = cy - dD - dH;

    if (isHL) {
      ctx.save();
      ctx.shadowColor = '#6B4FFF';
      ctx.shadowBlur = 22 + this.pulse * 12;
      ctx.fillStyle = 'rgba(107,79,255,0.08)';
      ctx.fillRect(x - 12, topY - 12, dW + 24, dD + dH + 24);
      ctx.restore();
    }

    // Desk top surface
    ctx.fillStyle = '#DDD5C0';
    ctx.fillRect(x, topY, dW, dD);
    // Desk top highlight
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(x, topY, dW, 3 * s);
    // Desk front face
    ctx.fillStyle = '#B8A888';
    ctx.fillRect(x, topY + dD, dW, dH);
    // Edge shadow
    ctx.fillStyle = 'rgba(0,0,0,0.1)';
    ctx.fillRect(x, topY + dD - 2, dW, 3);
    // Desk legs (2)
    ctx.fillStyle = '#888070';
    const legW = 4 * s;
    const legH = 18 * s;
    ctx.fillRect(x + 8 * s, topY + dD + dH, legW, legH);
    ctx.fillRect(x + dW - 12 * s, topY + dD + dH, legW, legH);

    // ─ Monitor ─
    const mW = 38 * s;
    const mH = 26 * s;
    const mX = cx - mW / 2;
    const mY = topY - mH - 2 * s;

    // Stand
    ctx.fillStyle = '#222';
    ctx.fillRect(cx - 4 * s, topY - 6 * s, 8 * s, 6 * s);
    ctx.fillRect(cx - 10 * s, topY - 7 * s, 20 * s, 2 * s);

    // Screen bezel
    ctx.fillStyle = '#181818';
    ctx.fillRect(mX - 2, mY - 2, mW + 4, mH + 4);

    // Screen content
    const sg = ctx.createLinearGradient(mX, mY, mX, mY + mH);
    sg.addColorStop(0, '#0D1B2A');
    sg.addColorStop(1, '#162840');
    ctx.fillStyle = sg;
    ctx.fillRect(mX, mY, mW, mH);

    // Code lines on screen
    obj._screenLines.forEach((line, i) => {
      ctx.fillStyle = line.color;
      ctx.globalAlpha = 0.75;
      ctx.fillRect(mX + 3, mY + 3 + i * (mH / 7), line.w * (mW - 6), Math.max(1.5, 2 * s));
      ctx.globalAlpha = 1;
    });

    // ─ Desk lamp ─
    const lx = x + dW - 18 * s;
    const lbaseY = topY;
    ctx.fillStyle = '#1A1A1A';
    ctx.fillRect(lx, lbaseY - 18 * s, 2.5 * s, 18 * s);
    ctx.fillRect(lx - 6 * s, lbaseY - 22 * s, 14 * s, 4 * s);
    // Glow
    const lg = ctx.createRadialGradient(lx, lbaseY - 12 * s, 0, lx, lbaseY - 12 * s, 28 * s);
    lg.addColorStop(0, 'rgba(255,245,190,0.28)');
    lg.addColorStop(1, 'rgba(255,245,190,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(lx - 28 * s, lbaseY - 30 * s, 56 * s, 40 * s);

    // ─ Papers on desk ─
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(x + 8 * s, topY + 6 * s, 18 * s, 12 * s);
    ctx.fillStyle = 'rgba(200,220,255,0.6)';
    ctx.fillRect(x + 10 * s, topY + 2 * s, 18 * s, 12 * s);

    // ─ Label ─
    ctx.fillStyle = isHL ? '#6B4FFF' : '#5A4A38';
    ctx.font = `${Math.max(9, Math.round(11 * s))}px "Open Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(obj.label || 'Workstation', cx, cy + 10);
  }

  // ─── CHARACTER ────────────────────────────────────────────────────────────
  _drawCharacter(npc, { x: cx, y: cy, scale: s }) {
    const { ctx } = this;
    const bodyColors = ['#3A5A8A', '#7A3A5A', '#3A7A5A', '#7A6A3A', '#5A3A8A'];
    const hairColors = ['#1A0A00', '#3A2A18', '#080808', '#7A5A38'];
    const skinTones = ['#E8C8A0', '#C8A070', '#E0B890', '#D4A880'];
    const ci = Math.abs((npc.id || 'x').charCodeAt(0)) % bodyColors.length;

    const headR = 11 * s;
    const headY = cy - 56 * s;

    // Ground shadow
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 2, 13 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Trousers/legs
    ctx.fillStyle = '#2A2A40';
    // Left leg
    ctx.beginPath();
    ctx.moveTo(cx - 3 * s, cy - 22 * s);
    ctx.lineTo(cx - 9 * s, cy);
    ctx.lineTo(cx - 4 * s, cy);
    ctx.lineTo(cx + 1 * s, cy - 22 * s);
    ctx.fill();
    // Right leg
    ctx.beginPath();
    ctx.moveTo(cx + 1 * s, cy - 22 * s);
    ctx.lineTo(cx + 4 * s, cy);
    ctx.lineTo(cx + 9 * s, cy);
    ctx.lineTo(cx + 3 * s, cy - 22 * s);
    ctx.fill();
    // Shoes
    ctx.fillStyle = '#111';
    ctx.fillRect(cx - 10 * s, cy - 2 * s, 8 * s, 4 * s);
    ctx.fillRect(cx + 2 * s, cy - 2 * s, 8 * s, 4 * s);

    // Torso
    ctx.fillStyle = bodyColors[ci];
    ctx.beginPath();
    ctx.moveTo(cx - 13 * s, headY + headR + 2 * s);
    ctx.lineTo(cx - 10 * s, cy - 22 * s);
    ctx.lineTo(cx + 10 * s, cy - 22 * s);
    ctx.lineTo(cx + 13 * s, headY + headR + 2 * s);
    ctx.closePath();
    ctx.fill();

    // Arms (angled down, working)
    ctx.strokeStyle = bodyColors[ci];
    ctx.lineWidth = 6 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 13 * s, headY + headR + 8 * s);
    ctx.lineTo(cx - 24 * s, cy - 28 * s);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 13 * s, headY + headR + 8 * s);
    ctx.lineTo(cx + 24 * s, cy - 28 * s);
    ctx.stroke();

    // Neck
    ctx.fillStyle = skinTones[ci % skinTones.length];
    ctx.fillRect(cx - 3 * s, headY + headR - 2 * s, 6 * s, 6 * s);

    // Head
    ctx.fillStyle = skinTones[ci % skinTones.length];
    ctx.beginPath();
    ctx.arc(cx, headY, headR, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = hairColors[ci % hairColors.length];
    ctx.beginPath();
    ctx.arc(cx, headY, headR, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(cx - headR, headY - headR, headR * 2, headR * 0.55);

    // Name
    ctx.fillStyle = '#1A1A1A';
    ctx.font = `${Math.max(8, Math.round(9 * s))}px "Open Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(npc.name || '', cx, cy + 14);
  }

  // ─── INTERACTION ──────────────────────────────────────────────────────────
  _handleClick(e) {
    const rect = this.canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (this.canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (this.canvas.height / rect.height);
    const W = this.canvas.width;
    const H = this.canvas.height;

    for (const obj of this.sceneObjects) {
      if (!obj.interactive) continue;
      const { x: cx, y: cy, scale: s } = project(obj.wx, obj.wz, W, H);
      const dW = 110 * s;
      const dD = 44 * s;
      const dH = 16 * s;
      const x = cx - dW / 2;
      const topY = cy - dD - dH;
      if (mx >= x && mx <= x + dW && my >= topY && my <= cy) {
        if (this.onObjectClick) this.onObjectClick(obj);
        return;
      }
    }
  }

  _handleMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (this.canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (this.canvas.height / rect.height);
    const W = this.canvas.width;
    const H = this.canvas.height;

    this.hoveredObjectId = null;
    for (const obj of this.sceneObjects) {
      const { x: cx, y: cy, scale: s } = project(obj.wx, obj.wz, W, H);
      const dW = 110 * s;
      const dD = 44 * s;
      const dH = 16 * s;
      const x = cx - dW / 2;
      const topY = cy - dD - dH;
      if (mx >= x && mx <= x + dW && my >= topY && my <= cy) {
        this.hoveredObjectId = obj.id;
        break;
      }
    }
  }

  destroy() {
    this.stopRenderLoop();
    this.canvas.removeEventListener('click', this._clickBound);
    this.canvas.removeEventListener('mousemove', this._moveBound);
  }
}
