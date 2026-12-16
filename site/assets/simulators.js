/* ==========================================================================
   Monochrome Editorial Mathematical Sandboxes (Zero Clutter · Ink SVGs)
   ========================================================================== */
(function () {
  "use strict";

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randNormal(rng) {
    const u1 = Math.max(1e-9, rng());
    const u2 = rng();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  }

  function solveLinearSystem(A, b) {
    const n = b.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
      let maxRow = col;
      for (let r = col + 1; r < n; r++) {
        if (Math.abs(M[r][col]) > Math.abs(M[maxRow][col])) maxRow = r;
      }
      const tmp = M[col];
      M[col] = M[maxRow];
      M[maxRow] = tmp;

      const pivot = M[col][col];
      if (Math.abs(pivot) < 1e-12) continue;
      for (let j = col; j <= n; j++) M[col][j] /= pivot;
      for (let r = 0; r < n; r++) {
        if (r !== col) {
          const factor = M[r][col];
          for (let j = col; j <= n; j++) M[r][j] -= factor * M[col][j];
        }
      }
    }
    return M.map((row) => row[n]);
  }

  /* ------------------------------------------------------------------------
     01. Overfitting & Cost-Based Defect Cutoff
     ------------------------------------------------------------------------ */
  function initLabML() {
    const degEl = document.getElementById("ml-degree");
    const noiseEl = document.getElementById("ml-noise");
    const threshEl = document.getElementById("ml-thresh");
    const cfnEl = document.getElementById("ml-cfn");
    const cfpEl = document.getElementById("ml-cfp");
    if (!degEl) return;

    const rng = mulberry32(42);
    const rawPts = [];
    for (let i = 0; i < 26; i++) {
      const x = -1 + (2 * i) / 25;
      const z = randNormal(rng);
      const trueY = 52 + 18 * x - 11 * x * x + 4 * x * x * x;
      rawPts.push({ x, z, trueY, isTrain: i % 3 !== 2 && i < 23 });
    }

    const rngCls = mulberry32(107);
    const batches = [];
    for (let i = 0; i < 160; i++) {
      const latent = randNormal(rngCls) * 1.35 - 0.85;
      const probTrue = 1 / (1 + Math.exp(-latent));
      const actual = rngCls() < probTrue ? 1 : 0;
      const score = Math.min(0.99, Math.max(0.01, 1 / (1 + Math.exp(-(latent + randNormal(rngCls) * 0.45)))));
      batches.push({ actual, score });
    }

    function fitPoly(trainPts, degree) {
      const m = degree + 1;
      const XtX = Array.from({ length: m }, () => new Array(m).fill(0));
      const Xty = new Array(m).fill(0);
      for (const p of trainPts) {
        const xp = new Array(m);
        xp[0] = 1;
        for (let d = 1; d < m; d++) xp[d] = xp[d - 1] * p.x;
        for (let r = 0; r < m; r++) {
          Xty[r] += xp[r] * p.y;
          for (let c = 0; c < m; c++) XtX[r][c] += xp[r] * xp[c];
        }
      }
      for (let d = 1; d < m; d++) XtX[d][d] += 1e-9;
      return solveLinearSystem(XtX, Xty);
    }

    function evalPoly(coeffs, x) {
      let sum = 0, xp = 1;
      for (let i = 0; i < coeffs.length; i++) {
        sum += coeffs[i] * xp;
        xp *= x;
      }
      return sum;
    }

    function update() {
      const deg = parseInt(degEl.value, 10);
      const noise = parseFloat(noiseEl.value);
      const tau = parseFloat(threshEl.value);
      const cFN = parseFloat(cfnEl.value);
      const cFP = parseFloat(cfpEl.value);

      document.getElementById("ml-degree-val").textContent = `deg ${deg}`;
      document.getElementById("ml-noise-val").textContent = `σ = ${noise.toFixed(1)}`;
      document.getElementById("ml-thresh-val").textContent = `τ = ${tau.toFixed(2)}`;
      document.getElementById("ml-cfn-val").textContent = `$${cFN}`;
      document.getElementById("ml-cfp-val").textContent = `$${cFP}`;

      const pts = rawPts.map((p) => ({ ...p, y: p.trueY + noise * 4.2 * p.z }));
      const trainPts = pts.filter((p) => p.isTrain);
      const testPts = pts.filter((p) => !p.isTrain);
      const coeffs = fitPoly(trainPts, deg);

      const rmse = (arr) =>
        Math.sqrt(arr.reduce((acc, p) => acc + Math.pow(p.y - evalPoly(coeffs, p.x), 2), 0) / arr.length);

      const trainRMSE = rmse(trainPts);
      const testRMSE = rmse(testPts);
      const regime =
        deg === 1
          ? "underfit (too stiff)"
          : testRMSE > trainRMSE * 1.55 && deg >= 5
            ? "overfit (chasing noise)"
            : "generalizing cleanly";

      document.getElementById("ml-train-rmse").textContent = trainRMSE.toFixed(2);
      document.getElementById("ml-test-rmse").textContent = testRMSE.toFixed(2);
      document.getElementById("ml-regime").textContent = regime;

      const W = 560, H = 195, padL = 32, padR = 12, padT = 14, padB = 26;
      const xToPx = (x) => padL + ((x + 1.05) / 2.1) * (W - padL - padR);
      const yMin = 15, yMax = 88;
      const clampY = (y) => Math.max(yMin - 4, Math.min(yMax + 4, y));
      const yToPx = (y) => padT + ((yMax - clampY(y)) / (yMax - yMin)) * (H - padT - padB);

      const curvePts = [], truePts = [];
      for (let s = 0; s <= 100; s++) {
        const xv = -1.02 + (2.04 * s) / 100;
        curvePts.push(`${xToPx(xv).toFixed(1)},${yToPx(evalPoly(coeffs, xv)).toFixed(1)}`);
        truePts.push(`${xToPx(xv).toFixed(1)},${yToPx(52 + 18 * xv - 11 * xv * xv + 4 * xv * xv * xv).toFixed(1)}`);
      }

      const dotsHtml = pts
        .map((p) => {
          const cx = xToPx(p.x).toFixed(1);
          const cy = yToPx(p.y).toFixed(1);
          return p.isTrain
            ? `<circle cx="${cx}" cy="${cy}" r="3.4" fill="currentColor"/>`
            : `<circle cx="${cx}" cy="${cy}" r="4.3" fill="var(--color-bg)" stroke="currentColor" stroke-width="1.6"/>`;
        })
        .join("");

      document.getElementById("ml-poly-svg").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="Train versus untouched holdout polynomial fit">
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.22"/>
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.22"/>
          <polyline fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="4,4" points="${truePts.join(" ")}"/>
          <polyline fill="none" stroke="currentColor" stroke-width="1.8" points="${curvePts.join(" ")}"/>
          ${dotsHtml}
          <text x="${padL + 6}" y="${padT + 11}" font-family="var(--font-mono)" font-size="10.5" fill="currentColor" opacity="0.65">● train (n=${trainPts.length})   ○ holdout (n=${testPts.length})   --- true curve</text>
        </svg>
      `;

      // Cutoff optimization
      function evalAt(t) {
        let tp = 0, fp = 0, fn = 0, tn = 0;
        for (const b of batches) {
          const pred = b.score >= t ? 1 : 0;
          if (pred === 1 && b.actual === 1) tp++;
          else if (pred === 1 && b.actual === 0) fp++;
          else if (pred === 0 && b.actual === 1) fn++;
          else tn++;
        }
        return {
          tp, fp, fn, tn,
          cost: fn * cFN + fp * cFP,
          prec: tp + fp > 0 ? tp / (tp + fp) : 1,
          rec: tp + fn > 0 ? tp / (tp + fn) : 0
        };
      }

      const cur = evalAt(tau);
      let bestTau = 0.5, minCost = Infinity;
      const sweep = [];
      for (let k = 5; k <= 95; k++) {
        const t = k / 100;
        const r = evalAt(t);
        sweep.push({ t, cost: r.cost });
        if (r.cost < minCost) {
          minCost = r.cost;
          bestTau = t;
        }
      }

      document.getElementById("ml-cost-cur").textContent = `$${cur.cost.toLocaleString()}`;
      document.getElementById("ml-opt-tau").textContent = `${bestTau.toFixed(2)} ($${minCost.toLocaleString()})`;
      document.getElementById("ml-prec-rec").textContent = `${(cur.prec * 100).toFixed(0)}% / ${(cur.rec * 100).toFixed(0)}%`;
      document.getElementById("ml-cm-summary").textContent = `TP ${cur.tp} · FP ${cur.fp} · FN ${cur.fn}`;

      const maxC = Math.max(...sweep.map((s) => s.cost), 1);
      const tx = (t) => padL + ((t - 0.05) / 0.9) * (W - padL - padR);
      const cy = (c) => padT + (1 - c / (maxC * 1.08)) * (H - padT - padB);
      const costPts = sweep.map((s) => `${tx(s.t).toFixed(1)},${cy(s.cost).toFixed(1)}`).join(" ");

      document.getElementById("ml-thresh-svg").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="Expected defect error cost across thresholds">
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.22"/>
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.22"/>
          <polyline fill="none" stroke="currentColor" stroke-width="1.8" points="${costPts}"/>
          <line x1="${tx(bestTau).toFixed(1)}" y1="${padT}" x2="${tx(bestTau).toFixed(1)}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="3,3"/>
          <circle cx="${tx(tau).toFixed(1)}" cy="${cy(cur.cost).toFixed(1)}" r="4.5" fill="currentColor"/>
          <text x="${padL + 6}" y="${padT + 11}" font-family="var(--font-mono)" font-size="10.5" fill="currentColor" opacity="0.65">● your cutoff τ=${tau.toFixed(2)}   --- lowest-cost τ*=${bestTau.toFixed(2)}</text>
        </svg>
      `;
    }

    [degEl, noiseEl, threshEl, cfnEl, cfpEl].forEach((el) => el.addEventListener("input", update));
    update();
  }

  /* ------------------------------------------------------------------------
     02. 3x3 Sliding Convolution & Token Self-Attention
     ------------------------------------------------------------------------ */
  function initLabDL() {
    const imgSel = document.getElementById("dl-image");
    const kerSel = document.getElementById("dl-kernel");
    const querySel = document.getElementById("dl-query-tok");
    const tempEl = document.getElementById("dl-temp");
    if (!imgSel) return;

    const IMAGES = {
      weld: [
        [10, 12, 95, 98, 12, 10],
        [11, 14, 96, 94, 13, 11],
        [10, 12, 99, 97, 15, 10],
        [12, 11, 93, 96, 12, 11],
        [10, 13, 97, 95, 11, 10],
        [11, 10, 94, 98, 13, 12]
      ],
      horiz: [
        [15, 16, 14, 15, 17, 15],
        [14, 15, 16, 15, 14, 16],
        [16, 18, 17, 16, 15, 17],
        [90, 92, 91, 94, 90, 92],
        [92, 95, 93, 91, 94, 93],
        [91, 93, 94, 92, 91, 95]
      ],
      pit: [
        [60, 62, 61, 60, 61, 62],
        [61, 60, 62, 61, 60, 61],
        [60, 62, 12, 10, 61, 60],
        [61, 61, 11, 14, 62, 61],
        [62, 60, 61, 60, 61, 62],
        [60, 61, 60, 62, 60, 61]
      ]
    };

    const KERNELS = {
      sobelX: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]],
      sobelY: [[-1, -2, -1], [0, 0, 0], [1, 2, 1]],
      sharpen: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]]
    };

    let activeR = 1, activeC = 1;

    function renderConv() {
      const img = IMAGES[imgSel.value];
      const ker = KERNELS[kerSel.value];

      const out = Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 4 }, (_, c) => {
          let sum = 0;
          for (let m = 0; m < 3; m++) for (let n = 0; n < 3; n++) sum += img[r + m][c + n] * ker[m][n];
          return sum;
        })
      );

      let inHtml = "";
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          const hit = r >= activeR && r < activeR + 3 && c >= activeC && c < activeC + 3;
          inHtml += `<div class="num-cell ${hit ? "is-patch" : ""}">${img[r][c]}</div>`;
        }
      }
      document.getElementById("dl-input-grid").innerHTML = inHtml;
      document.getElementById("dl-kernel-grid").innerHTML = ker.flat().map((v) => `<div class="num-cell">${v}</div>`).join("");

      const outBox = document.getElementById("dl-output-grid");
      let outHtml = "";
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const sel = r === activeR && c === activeC;
          outHtml += `<button type="button" class="num-cell ${sel ? "is-active" : ""}" data-r="${r}" data-c="${c}">${out[r][c]}</button>`;
        }
      }
      outBox.innerHTML = outHtml;
      outBox.querySelectorAll("[data-r]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeR = parseInt(btn.getAttribute("data-r"), 10);
          activeC = parseInt(btn.getAttribute("data-c"), 10);
          renderConv();
        });
      });

      const terms = [];
      for (let m = 0; m < 3; m++) {
        for (let n = 0; n < 3; n++) terms.push(`${img[activeR + m][activeC + n]}×(${ker[m][n]})`);
      }
      document.getElementById("dl-conv-math").textContent = `out[${activeR},${activeC}] = ${terms.join(" + ")} = ${out[activeR][activeC]}`;
    }

    const TOKENS = ["Batch", "409", "failed", "viscosity", "spec", "hold"];
    const Q_VEC = [
      [0.9, 0.8, 0.1, 0.2],
      [0.85, 0.9, 0.05, 0.1],
      [0.3, 0.2, 0.95, 0.75],
      [0.2, 0.3, 0.85, 0.3],
      [0.25, 0.25, 0.88, 0.4],
      [0.5, 0.4, 0.9, 0.95]
    ];
    const K_VEC = [
      [0.88, 0.75, 0.15, 0.35],
      [0.82, 0.92, 0.1, 0.25],
      [0.35, 0.15, 0.92, 0.88],
      [0.18, 0.28, 0.9, 0.35],
      [0.22, 0.22, 0.86, 0.42],
      [0.45, 0.35, 0.82, 0.92]
    ];

    function renderAttention() {
      const qIdx = parseInt(querySel.value, 10);
      const temp = parseFloat(tempEl.value);
      document.getElementById("dl-temp-val").textContent = `T = ${temp.toFixed(2)}`;

      const q = Q_VEC[qIdx];
      const scores = K_VEC.map((k) => q.reduce((s, v, i) => s + v * k[i], 0) / (2 * temp));
      const mx = Math.max(...scores);
      const exps = scores.map((s) => Math.exp(s - mx));
      const sum = exps.reduce((a, b) => a + b, 0);
      const w = exps.map((e) => e / sum);

      document.getElementById("dl-attn-bars").innerHTML = TOKENS.map((tok, i) => {
        const pct = (w[i] * 100).toFixed(1);
        return `
          <div style="display:grid;grid-template-columns:80px 1fr 48px;align-items:center;gap:12px;margin-bottom:6px;font-family:var(--font-mono);font-size:0.8rem;">
            <span style="color:${i === qIdx ? "var(--color-fg)" : "var(--color-fg-muted)"};">${tok}</span>
            <div style="height:5px;background:var(--color-bg-muted);">
              <div style="height:100%;width:${pct}%;background:var(--color-fg);"></div>
            </div>
            <span style="text-align:right;">${pct}%</span>
          </div>
        `;
      }).join("");
    }

    imgSel.addEventListener("change", renderConv);
    kerSel.addEventListener("change", renderConv);
    querySel.addEventListener("change", renderAttention);
    tempEl.addEventListener("input", renderAttention);
    renderConv();
    renderAttention();
  }

  /* ------------------------------------------------------------------------
     03. Retained-Earnings Allocation, Shrinkage & USD Forward Hedge
     ------------------------------------------------------------------------ */
  function initLabCap() {
    const budgetEl = document.getElementById("cap-budget");
    const lamEl = document.getElementById("cap-lambda");
    const shrinkEl = document.getElementById("cap-shrink");
    const liqEl = document.getElementById("cap-liq");
    const maxCapEl = document.getElementById("cap-max");
    const hedgeEl = document.getElementById("cap-hedge");
    if (!budgetEl) return;

    const ASSETS = [
      "Raw-material inventory",
      "Automated packaging capex",
      "Working-capital facility",
      "Liquid bank / treasury reserve"
    ];

    const rng = mulberry32(2027);
    const TRUE_MU = [14.2, 16.5, 9.4, 4.6];
    const LOAD = [
      [6.5, -4.2, 3.0],
      [8.2, -2.5, 5.5],
      [3.2, -1.0, 2.2],
      [0.2, 0.1, 0.35]
    ];

    function genScenarios(count) {
      const out = [];
      for (let s = 0; s < count; s++) {
        const fD = randNormal(rng), fFX = randNormal(rng);
        const ret = TRUE_MU.map((m, i) => m + LOAD[i][0] * fD + LOAD[i][1] * fFX + randNormal(rng) * LOAD[i][2]);
        out.push({ ret, dSpot: 5.8 * fFX + randNormal(rng) * 0.9, dFwd: 5.6 * fFX + randNormal(rng) * 0.45 });
      }
      return out;
    }

    const inSample = genScenarios(16);
    const holdout = genScenarios(24);

    const nIn = inSample.length;
    const estMu = [0, 0, 0, 0];
    for (const s of inSample) for (let i = 0; i < 4; i++) estMu[i] += s.ret[i] / nIn;
    const estCov = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    for (const s of inSample) {
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          estCov[i][j] += ((s.ret[i] - estMu[i]) * (s.ret[j] - estMu[j])) / (nIn - 1);
        }
      }
    }
    const grandMu = estMu.reduce((a, b) => a + b, 0) / 4;

    const mSpot = inSample.reduce((a, s) => a + s.dSpot, 0) / nIn;
    const mFwd = inSample.reduce((a, s) => a + s.dFwd, 0) / nIn;
    let covSF = 0, varF = 0;
    for (const s of inSample) {
      covSF += (s.dSpot - mSpot) * (s.dFwd - mFwd);
      varF += Math.pow(s.dFwd - mFwd, 2);
    }
    const hStar = covSF / varF;

    function projectSimplex(v, lb, ub) {
      let lo = -100, hi = 100;
      for (let it = 0; it < 60; it++) {
        const mid = 0.5 * (lo + hi);
        let s = 0;
        for (let i = 0; i < 4; i++) s += Math.min(ub[i], Math.max(lb[i], v[i] - mid));
        if (s > 1) lo = mid;
        else hi = mid;
      }
      const nu = 0.5 * (lo + hi);
      return v.map((val, i) => Math.min(ub[i], Math.max(lb[i], val - nu)));
    }

    function solveQP(mu, cov, lam, liqFloor, opCap) {
      const treasuryCap = Math.max(0.65, opCap);
      const lb = [0, 0, 0, liqFloor];
      const ub = [opCap, opCap, opCap, treasuryCap];

      if (liqFloor > treasuryCap + 1e-9) {
        return { feasible: false, msg: `infeasible — cash floor (${(liqFloor * 100).toFixed(0)}%) exceeds treasury cap (${(treasuryCap * 100).toFixed(0)}%)` };
      }
      const sumUb = ub.reduce((a, b) => a + b, 0);
      if (sumUb < 1 - 1e-9) {
        return { feasible: false, msg: `infeasible — bucket caps sum to ${(sumUb * 100).toFixed(0)}% (< 100% budget)` };
      }

      let w = projectSimplex([0.25, 0.25, 0.25, 0.25], lb, ub);
      for (let it = 0; it < 700; it++) {
        const grad = [0, 0, 0, 0];
        for (let i = 0; i < 4; i++) {
          let sr = 0;
          for (let j = 0; j < 4; j++) sr += cov[i][j] * w[j];
          grad[i] = mu[i] - lam * sr;
        }
        const nxt = projectSimplex(w.map((wi, i) => wi + 0.004 * grad[i]), lb, ub);
        const diff = Math.max(...nxt.map((nw, i) => Math.abs(nw - w[i])));
        w = nxt;
        if (diff < 1e-8) break;
      }

      const tight = [];
      if (Math.abs(w[3] - liqFloor) < 1e-3 && liqFloor > 0) tight.push("cash floor tight");
      for (let i = 0; i < 3; i++) if (Math.abs(w[i] - opCap) < 1e-3) tight.push(`cap ${i + 1} tight`);
      return { feasible: true, w, msg: `optimal (${tight.length ? tight.join(", ") : "interior solution"})` };
    }

    function evalHoldout(w, h) {
      const costPct = 0.18 * h;
      const rets = holdout.map((s) => {
        const base = w.reduce((a, wi, i) => a + wi * s.ret[i], 0);
        const fxWt = w[0] * 0.7 + w[1] * 0.4;
        return { unhedged: base, hedged: base + fxWt * (h * s.dFwd - costPct) };
      });
      const stats = (arr) => {
        const n = arr.length;
        const mean = arr.reduce((a, b) => a + b, 0) / n;
        const vol = Math.sqrt(arr.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (n - 1));
        const worst = arr.map((r) => -r).sort((a, b) => b - a);
        const k = Math.max(2, Math.ceil(n * 0.1));
        const es = worst.slice(0, k).reduce((a, b) => a + b, 0) / k;
        return { mean, vol, es };
      };
      return { unhedged: stats(rets.map((x) => x.unhedged)), hedged: stats(rets.map((x) => x.hedged)) };
    }

    function update() {
      const B = parseFloat(budgetEl.value);
      const lam = parseFloat(lamEl.value);
      const delta = parseFloat(shrinkEl.value);
      const liq = parseFloat(liqEl.value) / 100;
      const cap = parseFloat(maxCapEl.value) / 100;
      const h = parseFloat(hedgeEl.value);

      document.getElementById("cap-budget-val").textContent = `$${B}M`;
      document.getElementById("cap-lambda-val").textContent = `λ = ${lam.toFixed(1)}`;
      document.getElementById("cap-shrink-val").textContent = `${(delta * 100).toFixed(0)}%`;
      document.getElementById("cap-liq-val").textContent = `${(liq * 100).toFixed(0)}%`;
      document.getElementById("cap-max-val").textContent = `${(cap * 100).toFixed(0)}%`;
      document.getElementById("cap-hedge-val").textContent = `h = ${h.toFixed(2)} (h*=${hStar.toFixed(2)})`;

      const muS = estMu.map((m) => (1 - 0.5 * delta) * m + 0.5 * delta * grandMu);
      const covS = estCov.map((row, i) => row.map((v, j) => (i === j ? v : (1 - delta) * v)));
      const sol = solveQP(muS, covS, 0.12 * lam, liq, cap);

      document.getElementById("cap-solver-status").textContent = sol.msg;
      if (!sol.feasible) {
        document.getElementById("cap-exp-ret").textContent = "—";
        document.getElementById("cap-vol").textContent = "—";
        document.getElementById("cap-es").textContent = "—";
        document.getElementById("cap-bars").innerHTML = "";
        return;
      }

      const ho = evalHoldout(sol.w, h);
      const eq = evalHoldout([0.25, 0.25, 0.25, 0.25], 0);

      document.getElementById("cap-exp-ret").textContent = `${ho.hedged.mean.toFixed(2)}% ($${((B * ho.hedged.mean) / 100).toFixed(2)}M)`;
      document.getElementById("cap-vol").textContent = `${ho.hedged.vol.toFixed(2)}% (unhedged ${ho.unhedged.vol.toFixed(2)}%)`;
      document.getElementById("cap-es").textContent = `${ho.hedged.es.toFixed(2)}%`;

      document.getElementById("cap-bars").innerHTML = ASSETS.map((name, i) => {
        const pct = (sol.w[i] * 100).toFixed(1);
        const amt = (sol.w[i] * B).toFixed(2);
        return `
          <div class="leader-row" style="margin-bottom:0.45rem;">
            <span style="color:var(--color-fg);font-size:0.9rem;">${name}</span>
            <span class="leader-dash"></span>
            <span class="leader-time">${pct}% · $${amt}M</span>
          </div>
        `;
      }).join("");

      const front = [], rawFront = [];
      for (let l = 0.3; l <= 9.0; l += 0.45) {
        const s1 = solveQP(muS, covS, 0.12 * l, liq, cap);
        if (s1.feasible) front.push(evalHoldout(s1.w, h).hedged);
        const s0 = solveQP(estMu, estCov, 0.12 * l, 0, 1.0);
        if (s0.feasible) rawFront.push(evalHoldout(s0.w, 0).unhedged);
      }

      const W = 560, H = 195, padL = 32, padR = 14, padT = 14, padB = 26;
      const all = [...front, ...rawFront, ho.hedged, eq.unhedged];
      const minV = Math.max(0, Math.min(...all.map((p) => p.vol)) - 0.8);
      const maxV = Math.max(...all.map((p) => p.vol)) + 0.8;
      const minR = Math.min(...all.map((p) => p.mean)) - 0.9;
      const maxR = Math.max(...all.map((p) => p.mean)) + 0.9;

      const vx = (v) => padL + ((v - minV) / Math.max(0.5, maxV - minV)) * (W - padL - padR);
      const ry = (r) => padT + ((maxR - r) / Math.max(0.5, maxR - minR)) * (H - padT - padB);

      document.getElementById("cap-frontier-svg").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="Realized out-of-sample capital frontier">
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.22"/>
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.22"/>
          <polyline fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.3" stroke-dasharray="4,4" points="${rawFront.map((p) => `${vx(p.vol).toFixed(1)},${ry(p.mean).toFixed(1)}`).join(" ")}"/>
          <polyline fill="none" stroke="currentColor" stroke-width="1.8" points="${front.map((p) => `${vx(p.vol).toFixed(1)},${ry(p.mean).toFixed(1)}`).join(" ")}"/>
          <circle cx="${vx(eq.unhedged.vol).toFixed(1)}" cy="${ry(eq.unhedged.mean).toFixed(1)}" r="4" fill="var(--color-bg)" stroke="currentColor" stroke-width="1.6"/>
          <circle cx="${vx(ho.hedged.vol).toFixed(1)}" cy="${ry(ho.hedged.mean).toFixed(1)}" r="5" fill="currentColor"/>
          <text x="${padL + 6}" y="${padT + 11}" font-family="var(--font-mono)" font-size="10.5" fill="currentColor" opacity="0.65">● shrunk + hedged   ○ equal-split baseline   --- raw plug-in (holdout)</text>
        </svg>
      `;
    }

    [budgetEl, lamEl, shrinkEl, liqEl, maxCapEl, hedgeEl].forEach((el) => el.addEventListener("input", update));
    update();
  }

  /* ------------------------------------------------------------------------
     04. Endogenous Pricing Bias & Bilateral ZOPA
     ------------------------------------------------------------------------ */
  function initLabEcon() {
    const mcEl = document.getElementById("ec-mc");
    const capEl = document.getElementById("ec-cap");
    const endogEl = document.getElementById("ec-endog");
    const priceEl = document.getElementById("ec-price");

    const wtpEl = document.getElementById("zopa-wtp");
    const cashEl = document.getElementById("zopa-cash");
    const oppEl = document.getElementById("zopa-opp");
    const riskEl = document.getElementById("zopa-risk");
    const dealPEl = document.getElementById("zopa-price");
    const uncEl = document.getElementById("zopa-unc");
    if (!mcEl) return;

    const A = 180, B = 0.15, SUP_LO = 55, SUP_HI = 145;

    function updatePricing() {
      const c = parseFloat(mcEl.value);
      const K = parseFloat(capEl.value);
      const rho = parseFloat(endogEl.value);
      const userP = parseFloat(priceEl.value);

      document.getElementById("ec-mc-val").textContent = `$${c}`;
      document.getElementById("ec-cap-val").textContent = `${K} u`;
      document.getElementById("ec-endog-val").textContent = `ρ = ${rho.toFixed(2)}`;
      document.getElementById("ec-price-val").textContent = `$${userP}`;

      const qInt = Math.max(0, (A - c) / (2 * B));
      const qOpt = Math.min(qInt, K);
      const pOpt = A - B * qOpt;

      const qDem = Math.max(0, (A - userP) / B);
      const qSold = Math.min(qDem, K);
      const profUser = (userP - c) * qSold;
      const eps = qDem > 0 ? ((1 / B) * userP) / qDem : Infinity;

      const bNaive = B / Math.max(0.28, 1 - 0.72 * rho);
      const aNaive = 100 + bNaive * ((A - 100) / B);
      const qNaive = Math.min(K, Math.max(0, (aNaive - c) / (2 * bNaive)));
      const pNaive = aNaive - bNaive * qNaive;

      document.getElementById("ec-opt-p").textContent = `$${pOpt.toFixed(1)} (${qInt > K ? "cap tight" : "MR=MC"})`;
      document.getElementById("ec-profit").textContent = `$${Math.round(profUser).toLocaleString()}`;
      document.getElementById("ec-elast").textContent = Number.isFinite(eps) ? eps.toFixed(2) : "—";
      document.getElementById("ec-naive-bias").textContent = rho > 0.05 ? `$${pNaive.toFixed(1)} (+$${(pNaive - pOpt).toFixed(1)})` : "none";

      const warn = document.getElementById("ec-extrap-warn");
      warn.textContent =
        userP < SUP_LO || userP > SUP_HI
          ? `Note: $${userP} sits outside our observed data range ($${SUP_LO}–$${SUP_HI}); treat linear demand here as unverified extrapolation.`
          : "";

      const W = 560, H = 185, padL = 32, padR = 14, padT = 14, padB = 24;
      const pMin = 30, pMax = 175;
      const pts = [];
      let maxPr = 1;
      for (let p = pMin; p <= pMax; p += 2) {
        const pr = (p - c) * Math.min(K, Math.max(0, (A - p) / B));
        if (pr > maxPr) maxPr = pr;
        pts.push({ p, pr });
      }
      const minPr = Math.min(0, ...pts.map((x) => x.pr));
      const px = (p) => padL + ((p - pMin) / (pMax - pMin)) * (W - padL - padR);
      const py = (pr) => padT + ((maxPr * 1.08 - pr) / Math.max(1, maxPr * 1.08 - minPr)) * (H - padT - padB);

      document.getElementById("ec-pricing-svg").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="Contribution profit across candidate prices">
          <rect x="${px(SUP_LO).toFixed(1)}" y="${padT}" width="${(px(SUP_HI) - px(SUP_LO)).toFixed(1)}" height="${H - padT - padB}" fill="currentColor" fill-opacity="0.045"/>
          <line x1="${padL}" y1="${py(0).toFixed(1)}" x2="${W - padR}" y2="${py(0).toFixed(1)}" stroke="currentColor" stroke-opacity="0.22"/>
          <polyline fill="none" stroke="currentColor" stroke-width="1.8" points="${pts.map((pt) => `${px(pt.p).toFixed(1)},${py(pt.pr).toFixed(1)}`).join(" ")}"/>
          <line x1="${px(pOpt).toFixed(1)}" y1="${padT}" x2="${px(pOpt).toFixed(1)}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="3,3"/>
          ${rho > 0.05 ? `<line x1="${px(Math.min(pMax, pNaive)).toFixed(1)}" y1="${padT}" x2="${px(Math.min(pMax, pNaive)).toFixed(1)}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="1.5,3"/>` : ""}
          <circle cx="${px(userP).toFixed(1)}" cy="${py(profUser).toFixed(1)}" r="4.5" fill="currentColor"/>
          <text x="${padL + 6}" y="${padT + 11}" font-family="var(--font-mono)" font-size="10.5" fill="currentColor" opacity="0.65">shaded: data support [$55–$145]   --- causal P*=$${pOpt.toFixed(0)} ${rho > 0.05 ? "  ··· biased OLS P" : ""}</text>
        </svg>
      `;
    }

    function updateZopa() {
      const wtp = parseFloat(wtpEl.value);
      const cash = parseFloat(cashEl.value);
      const opp = parseFloat(oppEl.value);
      const risk = parseFloat(riskEl.value);
      const p = parseFloat(dealPEl.value);
      const unc = parseFloat(uncEl.value) / 100;
      const wta = cash + opp + risk;

      document.getElementById("zopa-wtp-val").textContent = `$${wtp}`;
      document.getElementById("zopa-cash-val").textContent = `$${cash}`;
      document.getElementById("zopa-opp-val").textContent = `$${opp}`;
      document.getElementById("zopa-risk-val").textContent = `$${risk}`;
      document.getElementById("zopa-price-val").textContent = `$${p}`;
      document.getElementById("zopa-unc-val").textContent = `±${(unc * 100).toFixed(0)}%`;

      const rngZ = mulberry32(99);
      let hits = 0;
      for (let i = 0; i < 400; i++) {
        if (wtp * (1 + (2 * rngZ() - 1) * unc) >= wta * (1 + (2 * rngZ() - 1) * unc)) hits++;
      }
      const prob = unc === 0 ? (wtp >= wta ? 100 : 0) : (hits / 400) * 100;

      document.getElementById("zopa-wta-total").textContent = `$${wta}`;
      document.getElementById("zopa-prob").textContent = `${prob.toFixed(0)}%`;

      const exists = wtp >= wta;
      if (!exists) {
        document.getElementById("zopa-range").textContent = "no positive ZOPA";
        document.getElementById("zopa-surplus-split").textContent = `−$${wta - wtp} gap`;
        document.getElementById("zopa-verdict").textContent =
          `Walk away or change deal terms: buyer max ($${wtp}) is below our operational floor ($${wta}). Never split the difference at $${((wtp + wta) / 2).toFixed(1)}.`;
      } else {
        const bs = wtp - p, ss = p - wta;
        document.getElementById("zopa-range").textContent = `[$${wta}, $${wtp}]`;
        document.getElementById("zopa-surplus-split").textContent = `buyer $${bs} · seller $${ss}`;
        document.getElementById("zopa-verdict").textContent =
          p >= wta && p <= wtp
            ? `Deal works at $${p}: total gains from trade are $${wtp - wta} ($${bs} to buyer, $${ss} to us).`
            : `ZOPA exists [$${wta}, $${wtp}], but $${p} falls outside—${p < wta ? "below our floor" : "above buyer's cap"}.`;
      }

      const W = 560, H = 92, pad = 28;
      const ax = (v) => pad + ((Math.min(220, Math.max(30, v)) - 30) / 190) * (W - 2 * pad);
      const xWta = ax(wta), xWtp = ax(wtp), xP = ax(p);

      document.getElementById("zopa-svg").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="Bilateral ZOPA number line">
          <line x1="${pad}" y1="44" x2="${W - pad}" y2="44" stroke="currentColor" stroke-opacity="0.25"/>
          ${
            exists
              ? `<rect x="${xWta.toFixed(1)}" y="36" width="${Math.max(2, xWtp - xWta).toFixed(1)}" height="16" fill="currentColor" fill-opacity="0.14"/>`
              : `<line x1="${xWtp.toFixed(1)}" y1="44" x2="${xWta.toFixed(1)}" y2="44" stroke="currentColor" stroke-dasharray="3,3"/>`
          }
          <line x1="${xWta.toFixed(1)}" y1="26" x2="${xWta.toFixed(1)}" y2="62" stroke="currentColor" stroke-width="1.6"/>
          <text x="${xWta.toFixed(1)}" y="20" font-family="var(--font-mono)" font-size="10.5" text-anchor="middle" fill="currentColor">WTA $${wta}</text>
          <line x1="${xWtp.toFixed(1)}" y1="26" x2="${xWtp.toFixed(1)}" y2="62" stroke="currentColor" stroke-width="1.6"/>
          <text x="${xWtp.toFixed(1)}" y="77" font-family="var(--font-mono)" font-size="10.5" text-anchor="middle" fill="currentColor">WTP $${wtp}</text>
          <circle cx="${xP.toFixed(1)}" cy="44" r="4.5" fill="currentColor"/>
        </svg>
      `;
    }

    [mcEl, capEl, endogEl, priceEl].forEach((el) => el.addEventListener("input", updatePricing));
    [wtpEl, cashEl, oppEl, riskEl, dealPEl, uncEl].forEach((el) => el.addEventListener("input", updateZopa));
    updatePricing();
    updateZopa();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLabML();
    initLabDL();
    initLabCap();
    initLabEcon();
  });
})();
