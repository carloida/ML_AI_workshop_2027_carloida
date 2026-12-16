# Workshop Multipage Companion Frontend (`site/`)

A fast, zero-backend, mobile-and-desktop responsive static web companion for the **Applied AI, Business Analytics and Decision Science** two-day corporate workshop.

The Blaine Group of Companies logo appears directly on the page background on all pages, without a logo card. `assets/blaine-group-logo.png` is a transparent web copy prepared from the supplied image; replace it with the official transparent or vector master before final brand sign-off if one is available.

## Pages

- [`index.html`](index.html) — Executive Overview, Interactive Business Decision → Method Matcher, Two-Day Arc, and Cross-Day Mathematical Continuity Bridges.
- [`day1.html`](day1.html) — Complete Day 1 Schedule (`08:30–17:00`), filterable Six-Question Method Cards (`D1-M01` to `D1-M11` + `Practicals 1–3`), and Interactive Codex/Claude Code Prompt Engineering Clinic.
- [`day2.html`](day2.html) — Complete Day 2 Schedule (`08:30–17:00`), QUANTRISK & BT5101 Guardrail Banners, Six-Question Method Cards (`D2-M01` to `D2-M07` + `Practicals 4, 5A, 5B & Capstone`), and Econometric/Negotiation Claim Diagnostic.
- [`labs.html`](labs.html) — Four live client-side mathematical and decision simulators:
  1. **Supervised ML Generalization & Payoff-Optimal Thresholding** (Vandermonde polynomial fitting on train vs. untouched holdout + asymmetric FN/FP cost curve).
  2. **3×3 Sliding Convolution & Scaled Dot-Product Self-Attention** (clickable receptive-field arithmetic + softmax temperature scaling).
  3. **Enterprise Capital Allocation, Shrinkage & FX Forward Hedging** (projected QP solver with explicit feasibility/binding-constraint status, out-of-sample Expected Shortfall, and minimum-variance hedge ratio $h^*$).
  4. **Causal Demand, Endogeneity Bias, Constrained Pricing & Bilateral ZOPA** (endogenous OLS vs. identified slope, capacity-constrained profit curve with extrapolation warning, operational seller WTA stack, and probabilistic ZOPA).
- [`gaps.html`](gaps.html) — Filterable 9-Gap Audit (`GAP-01` to `GAP-09`), persistent 10-point Sponsor & IT Intake Checklist with Markdown export, and Deliverable Readiness Table.

## Local Preview

Because the site has zero external runtime dependencies, you can either open `site/index.html` directly in a browser or serve it locally with Python:

```powershell
python -m http.server 8080 --directory site
```

Then visit `http://localhost:8080`.

### One-click Windows launch

Double-click [`Start Workshop Frontend.cmd`](../Start%20Workshop%20Frontend.cmd) in the repository root, or the **Blaine Workshop Frontend** Desktop shortcut. It starts the local Python preview server, opens a fresh page in your default browser, and reuses the server only when it serves the current repository files. Preview responses disable browser caching. There is no compile or build step.

## Deploying to the Internet & Sharing via QR Code

1. **GitHub Pages:** In repository Settings → Pages, deploy from a static workflow or publish the `site/` directory (e.g., `https://<username>.github.io/<repo>/site/`).
2. **Cloudflare Pages / Netlify Drop / Vercel:** Set the publish/output directory to `site` (no build command needed).
3. **Generate Your Slide QR Code:** Click **⊞ QR Link** in the top navigation bar on any deployed page, paste or confirm your public URL, and click **Download QR (.svg)** to drop a vector QR code directly onto your opening PowerPoint slide.
