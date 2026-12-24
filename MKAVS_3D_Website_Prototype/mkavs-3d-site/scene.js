import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { createClawAudio } from './audio.js';

// Built-in chamfered rounded box (avoids bare 'three' specifier in CDN addons)
function makeRoundedBox(w, h, d, segments = 3, radius = 0.025) {
  const r = Math.min(radius, w * 0.4, h * 0.4, d * 0.4);
  const iw = Math.max(0.001, w / 2 - r);
  const ih = Math.max(0.001, h / 2 - r);
  const cr = Math.min(r * 0.45, iw * 0.45, ih * 0.45);
  const s = new THREE.Shape();
  s.moveTo(-iw + cr, -ih);
  s.lineTo(iw - cr, -ih);
  s.quadraticCurveTo(iw, -ih, iw, -ih + cr);
  s.lineTo(iw, ih - cr);
  s.quadraticCurveTo(iw, ih, iw - cr, ih);
  s.lineTo(-iw + cr, ih);
  s.quadraticCurveTo(-iw, ih, -iw, ih - cr);
  s.lineTo(-iw, -ih + cr);
  s.quadraticCurveTo(-iw, -ih, -iw + cr, -ih);

  const depth = Math.max(0.002, d - r * 2);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelSegments: Math.max(2, segments),
    steps: 1,
    bevelSize: r,
    bevelThickness: r,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// 1. Procedural High-Resolution PBR Texture Generators
//    (Zero external dependencies, crisp machining grain, scratches & studio AO)
// ---------------------------------------------------------------------------
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function createBrushedMetalMaps({
  width = 512,
  height = 512,
  baseRough = 38,
  roughSpread = 28,
  streakCount = 1400,
  scratchCount = 55,
  vertical = false,
} = {}) {
  const [rc, rctx] = makeCanvas(width, height);
  const [bc, bctx] = makeCanvas(width, height);

  rctx.fillStyle = `rgb(${baseRough},${baseRough},${baseRough})`;
  rctx.fillRect(0, 0, width, height);
  bctx.fillStyle = 'rgb(128,128,128)';
  bctx.fillRect(0, 0, width, height);

  // Fine directional machining brush lines
  for (let i = 0; i < streakCount; i++) {
    const pos = Math.random() * (vertical ? width : height);
    const v = Math.max(8, Math.min(255, Math.round(baseRough + (Math.random() - 0.5) * roughSpread * 2)));
    const bv = Math.max(60, Math.min(200, Math.round(128 + (Math.random() - 0.5) * 34)));
    const alpha = 0.08 + Math.random() * 0.22;
    const thick = Math.random() < 0.8 ? 1 : 2;
    rctx.fillStyle = `rgba(${v},${v},${v},${alpha})`;
    bctx.fillStyle = `rgba(${bv},${bv},${bv},${alpha})`;
    if (vertical) {
      rctx.fillRect(pos, 0, thick, height);
      bctx.fillRect(pos, 0, thick, height);
    } else {
      rctx.fillRect(0, pos, width, thick);
      bctx.fillRect(0, pos, width, thick);
    }
  }

  // Subtle random hairline micro-scratches (adds photographed realism!)
  for (let i = 0; i < scratchCount; i++) {
    const x1 = Math.random() * width;
    const y1 = Math.random() * height;
    const len = 14 + Math.random() * 75;
    const ang = (Math.random() - 0.5) * 0.35 + (vertical ? Math.PI / 2 : 0);
    const x2 = x1 + Math.cos(ang) * len;
    const y2 = y1 + Math.sin(ang) * len;
    const alpha = 0.08 + Math.random() * 0.16;

    rctx.strokeStyle = `rgba(170,170,170,${alpha})`;
    rctx.lineWidth = 0.7;
    rctx.beginPath();
    rctx.moveTo(x1, y1);
    rctx.lineTo(x2, y2);
    rctx.stroke();

    bctx.strokeStyle = `rgba(85,85,85,${alpha})`;
    bctx.lineWidth = 0.7;
    bctx.beginPath();
    bctx.moveTo(x1, y1);
    bctx.lineTo(x2, y2);
    bctx.stroke();
  }

  const roughnessMap = new THREE.CanvasTexture(rc);
  const bumpMap = new THREE.CanvasTexture(bc);
  for (const t of [roughnessMap, bumpMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
  }
  return { roughnessMap, bumpMap };
}

function createAnodisedGrainMaps() {
  const [rc, rctx] = makeCanvas(256, 256);
  const img = rctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    // Subtle bead-blasted anodised sheen (roughness ~0.16 - 0.28)
    const v = 40 + Math.floor(Math.random() * 28);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  rctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(rc);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  return tex;
}

function createSoftShadowTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  const g = ctx.createRadialGradient(256, 256, 12, 256, 256, 240);
  g.addColorStop(0.0, 'rgba(18, 18, 22, 0.56)');
  g.addColorStop(0.32, 'rgba(20, 20, 26, 0.28)');
  g.addColorStop(0.68, 'rgba(20, 20, 26, 0.08)');
  g.addColorStop(1.0, 'rgba(20, 20, 26, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

// Feathered studio softbox texture (hot core -> creamy diffuser falloff)
function createFeatheredSoftboxTexture({
  inner = 'rgba(255,253,248,1.0)',
  mid = 'rgba(235,238,244,0.82)',
  outer = 'rgba(218,216,211,0.0)',
  radial = false,
} = {}) {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);
  if (radial) {
    const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 128);
    g.addColorStop(0.0, inner);
    g.addColorStop(0.45, mid);
    g.addColorStop(1.0, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  } else {
    // Soft vertical strip diffuser (bright center fading gently on all 4 edges)
    const gx = ctx.createLinearGradient(0, 0, 256, 0);
    gx.addColorStop(0.0, 'rgba(255,255,255,0)');
    gx.addColorStop(0.22, mid);
    gx.addColorStop(0.5, inner);
    gx.addColorStop(0.78, mid);
    gx.addColorStop(1.0, 'rgba(255,255,255,0)');
    ctx.fillStyle = gx;
    ctx.fillRect(0, 0, 256, 256);

    ctx.globalCompositeOperation = 'destination-in';
    const gy = ctx.createLinearGradient(0, 0, 0, 256);
    gy.addColorStop(0.0, 'rgba(255,255,255,0)');
    gy.addColorStop(0.14, 'rgba(255,255,255,1)');
    gy.addColorStop(0.86, 'rgba(255,255,255,1)');
    gy.addColorStop(1.0, 'rgba(255,255,255,0)');
    ctx.fillStyle = gy;
    ctx.fillRect(0, 0, 256, 256);
    ctx.globalCompositeOperation = 'source-over';
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

// Laser-etched hardware marking plate texture (MKAVS // M-01 · 316L + alignment ticks)
function createEtchedPlateTexture({
  text = 'MKAVS // M-01 · 316L',
  sub = 'PRECISION ACTUATOR · SER. 041',
  width = 1024,
  height = 256,
  darkBg = true,
} = {}) {
  const [c, ctx] = makeCanvas(width, height);
  ctx.fillStyle = darkBg ? '#0b0b0e' : '#b8bec7';
  ctx.fillRect(0, 0, width, height);

  // Subtle brushed metal lines inside the plate
  for (let i = 0; i < 240; i++) {
    const y = Math.random() * height;
    ctx.fillStyle = darkBg ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.03)';
    ctx.fillRect(0, y, width, 1);
  }

  const fg = darkBg ? 'rgba(232,235,240,0.88)' : 'rgba(20,22,26,0.78)';
  const dim = darkBg ? 'rgba(180,186,198,0.48)' : 'rgba(20,22,26,0.42)';
  const red = '#d90d29';

  // Micro calibration hairline ticks along bottom edge
  for (let x = 64; x <= width - 64; x += 28) {
    const major = ((x - 64) / 28) % 5 === 0;
    ctx.fillStyle = major ? fg : dim;
    ctx.fillRect(x, height - (major ? 44 : 30), major ? 3 : 2, major ? 26 : 12);
  }

  // Subtle crimson corner index bar
  ctx.fillStyle = red;
  ctx.fillRect(64, 62, 10, 74);

  // Laser-etched technical typography
  ctx.fillStyle = fg;
  ctx.font = '600 54px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 94, 86);

  ctx.fillStyle = dim;
  ctx.font = '500 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(sub, 94, 134);

  // Right-side alignment crosshair
  const cx = width - 108;
  const cy = 98;
  ctx.strokeStyle = dim;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.moveTo(cx - 34, cy);
  ctx.lineTo(cx + 34, cy);
  ctx.moveTo(cx, cy - 34);
  ctx.lineTo(cx, cy + 34);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Diamond CNC knurling bump + roughness maps for machined grip collar
function createKnurlMaps() {
  const size = 256;
  const [bc, bctx] = makeCanvas(size, size);
  const [rc, rctx] = makeCanvas(size, size);

  bctx.fillStyle = '#404040';
  bctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#909090';
  rctx.fillRect(0, 0, size, size);

  const step = 16;
  bctx.strokeStyle = '#f0f0f0';
  bctx.lineWidth = 3.2;
  rctx.strokeStyle = '#2c2c2c';
  rctx.lineWidth = 3.2;

  for (let i = -size; i < size * 2; i += step) {
    for (const ctx of [bctx, rctx]) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(i + size, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
    }
  }

  const bumpMap = new THREE.CanvasTexture(bc);
  const roughnessMap = new THREE.CanvasTexture(rc);
  for (const t of [bumpMap, roughnessMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 1.5);
    t.anisotropy = 4;
  }
  return { bumpMap, roughnessMap };
}

// Toothed gantry timing belt texture (scrolls horizontally with carriage X)
function createTimingBeltMaps() {
  const [c, ctx] = makeCanvas(256, 64);
  const [bc, bctx] = makeCanvas(256, 64);

  ctx.fillStyle = '#18181c';
  ctx.fillRect(0, 0, 256, 64);
  bctx.fillStyle = '#555555';
  bctx.fillRect(0, 0, 256, 64);

  // Repeating steel-reinforced belt ribs / teeth
  for (let x = 0; x < 256; x += 16) {
    ctx.fillStyle = '#2a2b32';
    ctx.fillRect(x, 0, 7, 64);
    ctx.fillStyle = '#0f1014';
    ctx.fillRect(x + 7, 0, 2, 64);
    bctx.fillStyle = '#efefef';
    bctx.fillRect(x, 0, 7, 64);
  }
  // Fine horizontal tension cord threads
  ctx.fillStyle = 'rgba(200,206,216,0.22)';
  ctx.fillRect(0, 14, 256, 2);
  ctx.fillRect(0, 48, 256, 2);

  const map = new THREE.CanvasTexture(c);
  const bumpMap = new THREE.CanvasTexture(bc);
  map.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, bumpMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(22, 1);
    t.anisotropy = 4;
  }
  return { map, bumpMap };
}

// ---------------------------------------------------------------------------
// 2. Procedural Studio Photography HDR Environment (PMREM)
//    Alternating high-intensity softboxes/strip lights and crisp black
//    negative-fill flags give chrome unmistakable liquid studio reflections.
// ---------------------------------------------------------------------------
function buildStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#151738');

  const warmSoftTex = createFeatheredSoftboxTexture({
    inner: 'rgba(255,248,236,1.0)',
    mid: 'rgba(244,236,222,0.78)',
    outer: 'rgba(218,216,211,0.0)',
  });
  const coolStripTex = createFeatheredSoftboxTexture({
    inner: 'rgba(244,249,255,1.0)',
    mid: 'rgba(216,228,244,0.76)',
    outer: 'rgba(218,216,211,0.0)',
  });
  const overheadTex = createFeatheredSoftboxTexture({
    inner: 'rgba(255,255,255,1.0)',
    mid: 'rgba(240,241,245,0.72)',
    outer: 'rgba(218,216,211,0.0)',
    radial: true,
  });
  const redStripTex = createFeatheredSoftboxTexture({
    inner: 'rgba(255,58,82,1.0)',
    mid: 'rgba(215,24,48,0.65)',
    outer: 'rgba(218,216,211,0.0)',
  });

  const panel = (w, h, colorScalar, pos, rot = [0, 0, 0], map = null) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(...colorScalar),
      map,
      transparent: Boolean(map),
      side: THREE.DoubleSide,
      toneMapped: false,
      depthWrite: !map,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    envScene.add(m);
    return m;
  };

  // Large enveloping studio cyclorama floor & ceiling bounce (deep Prussian navy for crisp contrast)
  panel(42, 42, [0.14, 0.15, 0.28], [0, -7, 0], [-Math.PI / 2, 0, 0]);
  panel(42, 42, [0.22, 0.24, 0.42], [0, 12, 0], [Math.PI / 2, 0, 0]);

  // Crisp negative-fill black flags (CRITICAL for razor-sharp chrome banding on dark navy!)
  panel(4.8, 16, [0.015, 0.016, 0.03], [-7.0, 1, 2.2], [0, Math.PI / 2.2, 0]);
  panel(4.4, 16, [0.015, 0.016, 0.03], [7.3, 1, 1.6], [0, -Math.PI / 2.2, 0]);
  panel(18, 2.9, [0.018, 0.02, 0.04], [0, 0.2, -9.5], [0, 0, 0]);
  panel(3.6, 11, [0.02, 0.022, 0.045], [-2.2, 1.5, 9.8], [0, Math.PI, 0]);
  panel(3.2, 10, [0.02, 0.022, 0.045], [4.1, 0.8, 9.5], [0, Math.PI, 0]);

  // Overhead feathered studio softbox (controlled intensity — zero blowout/glow)
  panel(16, 10, [2.8, 2.85, 3.0], [0, 8.8, 1.5], [Math.PI / 2, 0, 0], overheadTex);

  // Feathered vertical strip lights — crisp metallic chrome ribbons without halo
  panel(2.6, 16, [3.8, 3.75, 3.65], [-4.8, 1.5, 4.2], [0, Math.PI / 3.4, 0], warmSoftTex);
  panel(2.0, 15, [3.4, 3.55, 3.9], [4.9, 1.2, 4.8], [0, -Math.PI / 3.2, 0], coolStripTex);
  panel(1.8, 14, [2.8, 2.95, 3.3], [-9.2, 2.0, -3.5], [0, Math.PI / 1.65, 0], coolStripTex);
  panel(2.1, 14, [2.9, 2.85, 2.75], [8.8, 1.8, -4.2], [0, -Math.PI / 1.6, 0], warmSoftTex);

  // Soft frontal fill card for dark anodised beam detail
  panel(9.5, 5.8, [1.55, 1.6, 1.75], [0.8, 2.6, 9.2], [0, Math.PI, 0], overheadTex);

  // Very subtle crimson accent strip (restrained, no glow wash)
  panel(1.0, 8.5, [1.6, 0.14, 0.24], [6.0, -1.6, 5.6], [0, -Math.PI / 2.6, 0], redStripTex);
  panel(5.5, 0.7, [1.2, 0.10, 0.18], [-2.5, -4.4, 5.2], [-Math.PI / 3.5, 0, 0], redStripTex);

  const envRT = pmrem.fromScene(envScene, 0.02);
  pmrem.dispose();
  return envRT.texture;
}

// ---------------------------------------------------------------------------
// 2b. Zero-Dependency Selective HDR Optical Bloom + Subtle Vignette Composer
//     Runs entirely on pure THREE.WebGLRenderTarget (no bare addon imports!).
// ---------------------------------------------------------------------------
function createOpticalComposer(renderer) {
  const isWebGL2 = renderer.capabilities.isWebGL2;
  const rtType = isWebGL2 ? THREE.HalfFloatType : THREE.UnsignedByteType;
  let w = 1;
  let h = 1;

  const rtOpts = {
    type: rtType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    depthBuffer: true,
    stencilBuffer: false,
  };

  const sceneRT = new THREE.WebGLRenderTarget(1, 1, rtOpts);
  const brightRT = new THREE.WebGLRenderTarget(1, 1, { ...rtOpts, depthBuffer: false });
  const blurRT = new THREE.WebGLRenderTarget(1, 1, { ...rtOpts, depthBuffer: false });

  const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const vert = `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
  `;

  // Bright-pass extract (threshold > 1.12 so ONLY hot chrome glints & crimson bloom!)
  const brightMat = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: null },
      uThreshold: { value: 1.12 },
    },
    vertexShader: vert,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float uThreshold;
      varying vec2 vUv;
      void main() {
        vec3 col = texture2D(tDiffuse, vUv).rgb;
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        float soft = smoothstep(uThreshold, uThreshold + 0.65, lum);
        gl_FragColor = vec4(col * soft, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
  });

  // Separable 9-tap Gaussian blur pass
  const blurMat = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: null },
      uDir: { value: new THREE.Vector2(1, 0) },
      uTexel: { value: new THREE.Vector2(1 / 512, 1 / 512) },
    },
    vertexShader: vert,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 uDir;
      uniform vec2 uTexel;
      varying vec2 vUv;
      void main() {
        vec2 step = uDir * uTexel * 2.2;
        vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
        sum += texture2D(tDiffuse, vUv + step * 1.0).rgb * 0.1945946;
        sum += texture2D(tDiffuse, vUv - step * 1.0).rgb * 0.1945946;
        sum += texture2D(tDiffuse, vUv + step * 2.0).rgb * 0.1216216;
        sum += texture2D(tDiffuse, vUv - step * 2.0).rgb * 0.1216216;
        sum += texture2D(tDiffuse, vUv + step * 3.0).rgb * 0.054054;
        sum += texture2D(tDiffuse, vUv - step * 3.0).rgb * 0.054054;
        sum += texture2D(tDiffuse, vUv + step * 4.0).rgb * 0.016216;
        sum += texture2D(tDiffuse, vUv - step * 4.0).rgb * 0.016216;
        gl_FragColor = vec4(sum, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
  });

  // Final ACES Filmic composite + ultra-subtle optical vignette
  const compMat = new THREE.ShaderMaterial({
    uniforms: {
      tScene: { value: null },
      tBloom: { value: null },
      uExposure: { value: 1.06 },
      uBloomStrength: { value: 0.16 },
    },
    vertexShader: vert,
    fragmentShader: `
      uniform sampler2D tScene;
      uniform sampler2D tBloom;
      uniform float uExposure;
      uniform float uBloomStrength;
      varying vec2 vUv;

      vec3 acesFilm(vec3 x) {
        const float a = 2.51;
        const float b = 0.03;
        const float c = 2.43;
        const float d = 0.59;
        const float e = 0.14;
        return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
      }

      void main() {
        vec3 col = texture2D(tScene, vUv).rgb;
        vec3 bloom = texture2D(tBloom, vUv).rgb;
        vec3 hdr = (col + bloom * uBloomStrength) * uExposure;
        vec3 mapped = acesFilm(hdr);

        // Very subtle optical vignette keeping editorial white center crisp
        vec2 p = vUv - 0.5;
        float vig = 1.0 - dot(p, p) * 0.14;
        mapped *= clamp(vig, 0.90, 1.0);

        // Linear to sRGB
        mapped = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
        gl_FragColor = vec4(mapped, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
  });

  const quad = new THREE.Mesh(quadGeo, brightMat);
  const passScene = new THREE.Scene();
  passScene.add(quad);

  function setSize(width, height, dpr = 1) {
    w = Math.max(2, Math.floor(width * dpr));
    h = Math.max(2, Math.floor(height * dpr));
    sceneRT.setSize(w, h);
    const bw = Math.max(2, Math.floor(w / 2));
    const bh = Math.max(2, Math.floor(h / 2));
    brightRT.setSize(bw, bh);
    blurRT.setSize(bw, bh);
    blurMat.uniforms.uTexel.value.set(1 / bw, 1 / bh);
  }

  function render(scene, camera) {
    // 1. Render scene to HDR target
    renderer.setRenderTarget(sceneRT);
    renderer.render(scene, camera);

    // 2. Extract HDR highlights (> 1.12)
    quad.material = brightMat;
    brightMat.uniforms.tDiffuse.value = sceneRT.texture;
    renderer.setRenderTarget(brightRT);
    renderer.render(passScene, orthoCam);

    // 3. Horizontal + Vertical Gaussian blur
    quad.material = blurMat;
    blurMat.uniforms.tDiffuse.value = brightRT.texture;
    blurMat.uniforms.uDir.value.set(1, 0);
    renderer.setRenderTarget(blurRT);
    renderer.render(passScene, orthoCam);

    blurMat.uniforms.tDiffuse.value = blurRT.texture;
    blurMat.uniforms.uDir.value.set(0, 1);
    renderer.setRenderTarget(brightRT);
    renderer.render(passScene, orthoCam);

    // 4. Composite onto screen with ACES + subtle vignette
    quad.material = compMat;
    compMat.uniforms.tScene.value = sceneRT.texture;
    compMat.uniforms.tBloom.value = brightRT.texture;
    renderer.setRenderTarget(null);
    renderer.render(passScene, orthoCam);
  }

  return { setSize, render, isHDR: isWebGL2 };
}

// ---------------------------------------------------------------------------
// 3. Dynamic Constant-Cross-Section Helical Spring Mesh
//    Vertices update directly along vertical extension & horizontal flex so the
//    stainless wire stays PERFECTLY ROUND (never flattened by scale.y!).
// ---------------------------------------------------------------------------
function createDynamicSpring({
  radius = 0.135,
  wireRadius = 0.036,
  turns = 8.0,
  tubularSegments = 220,
  radialSegments = 12,
  material,
}) {
  const geo = new THREE.BufferGeometry();
  const ringCount = tubularSegments + 1;
  const vertCount = ringCount * (radialSegments + 1);
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = [];

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;
      const b = (i + 1) * (radialSegments + 1) + j;
      const c = (i + 1) * (radialSegments + 1) + (j + 1);
      const d = i * (radialSegments + 1) + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }
  geo.setIndex(indices);

  // Precompute normalized helical ring angles & cosine/sine tables
  const angles = new Float32Array(ringCount);
  const cosA = new Float32Array(ringCount);
  const sinA = new Float32Array(ringCount);
  const cosB = new Float32Array(radialSegments + 1);
  const sinB = new Float32Array(radialSegments + 1);

  for (let i = 0; i < ringCount; i++) {
    const f = i / tubularSegments;
    const a = f * turns * Math.PI * 2;
    angles[i] = a;
    cosA[i] = Math.cos(a);
    sinA[i] = Math.sin(a);
  }
  for (let j = 0; j <= radialSegments; j++) {
    const b = (j / radialSegments) * Math.PI * 2;
    cosB[j] = Math.cos(b);
    sinB[j] = Math.sin(b);
  }

  for (let i = 0; i < ringCount; i++) {
    for (let j = 0; j <= radialSegments; j++) {
      const uvIdx = (i * (radialSegments + 1) + j) * 2;
      uvs[uvIdx] = i / tubularSegments;
      uvs[uvIdx + 1] = j / radialSegments;
    }
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const posAttr = geo.attributes.position;
  const normAttr = geo.attributes.normal;

  // Update spring geometry in-place (~0.08 ms per spring)
  function update(length, flexX = 0, flexZ = 0) {
    const safeLen = Math.max(0.35, length);
    const pitchY = -safeLen;
    const pitchSlope = pitchY / (turns * Math.PI * 2);

    for (let i = 0; i < ringCount; i++) {
      const f = i / tubularSegments;
      // Smooth sine belly flex when carriage accelerates horizontally
      const bow = Math.sin(f * Math.PI);
      const bx = flexX * bow;
      const bz = flexZ * bow;

      const ca = cosA[i];
      const sa = sinA[i];
      const cx = radius * ca + bx;
      const cy = pitchY * f;
      const cz = radius * sa + bz;

      // Tangent vector of helix
      let tx = -radius * sa;
      let ty = pitchSlope;
      let tz = radius * ca;
      const tLen = Math.hypot(tx, ty, tz) || 1;
      tx /= tLen;
      ty /= tLen;
      tz /= tLen;

      // Radial normal vector (pointing outward from helix axis)
      const nx = ca;
      const ny = 0;
      const nz = sa;

      // Binormal = tangent x normal
      const bnx = ty * nz - tz * ny;
      const bny = tz * nx - tx * nz;
      const bnz = tx * ny - ty * nx;

      const base = i * (radialSegments + 1);
      for (let j = 0; j <= radialSegments; j++) {
        const cb = cosB[j];
        const sb = sinB[j];
        const rnx = cb * nx + sb * bnx;
        const rny = cb * ny + sb * bny;
        const rnz = cb * nz + sb * bnz;
        const idx = (base + j) * 3;
        positions[idx] = cx + wireRadius * rnx;
        positions[idx + 1] = cy + wireRadius * rny;
        positions[idx + 2] = cz + wireRadius * rnz;
        normals[idx] = rnx;
        normals[idx + 1] = rny;
        normals[idx + 2] = rnz;
      }
    }
    posAttr.needsUpdate = true;
    normAttr.needsUpdate = true;
    geo.computeBoundingSphere();
  }

  update(1.35, 0, 0);
  return { mesh, update };
}

// ---------------------------------------------------------------------------
// 4. Precision Extruded Bevelled Claw Finger Profile (CAD-like Jaw Geometry)
// ---------------------------------------------------------------------------
function createBevelShape(points, thickness = 0.085, bevel = 0.022) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
  geo.translate(0, 0, -thickness / 2);
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// 5. Main Scene Initialization
// ---------------------------------------------------------------------------
export function initClawScene({ host, statusEl, hintEl, soundBtn, onScrollProgress }) {
  const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let reducedMotion = Boolean(reducedMotionQuery?.matches);
  const audio = createClawAudio();

  // Transparent background so the claw renders on the TOPMOST layer over sliding pages!
  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(30, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 100);
  camera.position.set(0, 0.90, 10.1);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  const initialW = host.clientWidth;
  const initialH = Math.max(1, host.clientHeight);
  const initialDpr = Math.min(window.devicePixelRatio || 1, initialW < 768 || initialW / initialH < 1.05 ? 1.5 : 2);
  renderer.setPixelRatio(initialDpr);
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);

  // Responsive camera framing helper so pulley wheels hug top edge cleanly across viewports
  let baseCamZ = 10.1;
  let baseLookY = 0.44;
  let baseCamY = 0.90;
  function updateCameraFraming() {
    const w = host.clientWidth;
    const h = Math.max(1, host.clientHeight);
    const aspect = w / h;
    if (aspect < 0.72) {
      // Narrow portrait mobile (e.g. 390x844, 375x667)
      // Frame so wheels (y = 3.16, z = 0.37) sit half-hidden at the top edge of the phone window
      baseCamZ = 13.8;
      baseCamY = -0.10;
      baseLookY = -0.46;
    } else if (aspect < 1.05) {
      // Portrait tablet (e.g. 768x1024)
      baseCamZ = 12.2;
      baseCamY = 0.90;
      baseLookY = 0.40;
    } else if (aspect > 2.0) {
      // Ultrawide desktop
      baseCamZ = 9.6;
      baseCamY = 0.90;
      baseLookY = 0.46;
    } else {
      baseCamZ = 10.1;
      baseCamY = 0.90;
      baseLookY = 0.44;
    }
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    const dpr = Math.min(window.devicePixelRatio || 1, w < 768 || aspect < 1.05 ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
  }
  updateCameraFraming();

  // Studio HDR environment reflections
  const studioEnv = buildStudioEnvironment(renderer);
  scene.environment = studioEnv;
  if ('environmentIntensity' in scene) {
    scene.environmentIntensity = 1.15;
  }

  // Real studio light rig (adds soft contact shadows & moving specular glints)
  const hemi = new THREE.HemisphereLight(0xffffff, 0xcac6be, 0.55);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(-4.2, 8.5, 6.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(512, 512);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 22;
  keyLight.shadow.camera.left = -4.5;
  keyLight.shadow.camera.right = 4.5;
  keyLight.shadow.camera.top = 5.5;
  keyLight.shadow.camera.bottom = -4.5;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.radius = 3;
  scene.add(keyLight);

  // Cursor-tracked travelling studio glint light (clean, controlled — no glow blowout!)
  const sweepLight = new THREE.PointLight(0xffffff, 5.5, 16, 1.6);
  sweepLight.position.set(1.5, 2.2, 4.8);
  scene.add(sweepLight);

  // Very subtle crimson reflected accent near the mKavs medallion (no pink wash)
  const redBounceLight = new THREE.PointLight(0xd90d29, 0.85, 4.2, 1.8);
  redBounceLight.position.set(0.0, 0.7, 0.9);
  scene.add(redBounceLight);

  // Cool crisp rim light separating dark anodised beam from #11122E Prussian background
  const rimLight = new THREE.DirectionalLight(0xdde6ff, 1.65);
  rimLight.position.set(5.5, 3.8, -5.2);
  scene.add(rimLight);

  // -------------------------------------------------------------------------
  // PBR Material Library
  // -------------------------------------------------------------------------
  const brushedMaps = createBrushedMetalMaps({ baseRough: 34, roughSpread: 26, streakCount: 1600, scratchCount: 60 });
  const brushedVertMaps = createBrushedMetalMaps({ baseRough: 48, roughSpread: 30, streakCount: 1400, scratchCount: 40, vertical: true });
  const anodisedRough = createAnodisedGrainMaps();
  const stainlessMaps = createBrushedMetalMaps({ width: 512, height: 128, baseRough: 22, roughSpread: 18, streakCount: 800, scratchCount: 25 });
  const knurlMaps = createKnurlMaps();
  const yokePlateTex = createEtchedPlateTexture({
    text: 'MKAVS // M-01',
    sub: '316L STAINLESS · CNC YOKE',
    width: 1024,
    height: 192,
    darkBg: true,
  });
  const actuatorPlateTex = createEtchedPlateTexture({
    text: 'MKAVS // M-01 · 316L',
    sub: 'PNEUMATIC ACTUATOR · 0.6 MPa',
    width: 1024,
    height: 256,
    darkBg: true,
  });

  // 1. Glossy black anodised metal (top beam & pneumatic cylinder)
  const matAnodisedBlack = new THREE.MeshPhysicalMaterial({
    color: 0x0b0b0e,
    metalness: 0.78,
    roughness: 0.28,
    roughnessMap: anodisedRough,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.35,
  });

  // 2. Reflective mirror chrome (suspension rod & linkage bars)
  const matMirrorChrome = new THREE.MeshPhysicalMaterial({
    color: 0xf4f5f7,
    metalness: 1.0,
    roughness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.15,
  });

  // 3. Brushed chrome (claw fingers & crown rings)
  const matBrushedChrome = new THREE.MeshPhysicalMaterial({
    color: 0xe6e8ec,
    metalness: 1.0,
    roughness: 0.34,
    roughnessMap: brushedMaps.roughnessMap,
    bumpMap: brushedMaps.bumpMap,
    bumpScale: 0.008,
    clearcoat: 0.35,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.1,
  });

  // 4. Polished stainless steel (helical springs)
  const matStainless = new THREE.MeshPhysicalMaterial({
    color: 0xe9ebef,
    metalness: 1.0,
    roughness: 0.22,
    roughnessMap: stainlessMaps.roughnessMap,
    bumpMap: stainlessMaps.bumpMap,
    bumpScale: 0.005,
    envMapIntensity: 1.15,
  });

  // 5. Machined aluminium (joints, collars, yoke, pulley faces, hex bolts)
  const matMachinedAlum = new THREE.MeshPhysicalMaterial({
    color: 0xbac0c8,
    metalness: 0.94,
    roughness: 0.42,
    roughnessMap: brushedVertMaps.roughnessMap,
    bumpMap: brushedVertMaps.bumpMap,
    bumpScale: 0.011,
    envMapIntensity: 1.15,
  });

  // 6. Dark micro-grip pad rubber (inner jaw tips)
  const matGripPad = new THREE.MeshStandardMaterial({
    color: 0x16171a,
    metalness: 0.12,
    roughness: 0.78,
  });

  // 7. Single-pass clear optical glass (collar damper sight ring — avoids double-rendering the whole scene)
  const matClearGlass = new THREE.MeshPhysicalMaterial({
    color: 0xeef5fb,
    metalness: 0.0,
    roughness: 0.04,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    ior: 1.52,
    reflectivity: 1.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.025,
    envMapIntensity: 2.0,
  });

  // 8. Glossy obsidian black glass (central MKAVS object core)
  const matBlackGlass = new THREE.MeshPhysicalMaterial({
    color: 0x050508,
    metalness: 0.08,
    roughness: 0.035,
    clearcoat: 1.0,
    clearcoatRoughness: 0.025,
    reflectivity: 1.0,
    ior: 1.62,
    envMapIntensity: 1.75,
  });

  // 9. Metallic anodised crimson red (MKAVS accents & inner nucleus)
  const matMetallicRed = new THREE.MeshPhysicalMaterial({
    color: 0xc81733,
    metalness: 0.86,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    emissive: new THREE.Color('#3b030c'),
    emissiveIntensity: 0.35,
    envMapIntensity: 1.45,
  });

  // -------------------------------------------------------------------------
  // Helper Primitives
  // -------------------------------------------------------------------------
  const makeCyl = (r1, r2, h, mat, seg = 32) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat);
  const makeBolt = (scale = 1) => {
    const b = makeCyl(0.038 * scale, 0.038 * scale, 0.032 * scale, matMachinedAlum, 6);
    b.rotation.x = Math.PI / 2;
    return b;
  };
  const connectBar = (parent, a, b, r, mat) => {
    const A = new THREE.Vector3(...a);
    const B = new THREE.Vector3(...b);
    const d = new THREE.Vector3().subVectors(B, A);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 18), mat);
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  // -------------------------------------------------------------------------
  // Mechanical Constants
  // -------------------------------------------------------------------------
  const BEAM_Y = 3.22;
  const SPRING_X = 0.66;
  const SPRING_TOP_Y = 2.74;
  const REST_SPRING_LEN = 1.24; // Rest distance from top seat to lower yoke seat
  const FLOOR_Y = -2.25; // Invisible editorial studio floor plane
  const PRIZE_REST_OFFSET_Y = 0.52; // Radius from medallion center to floor contact
  const CLAW_GRIP_LOCAL_Y = -0.80; // Center between the 3 micro-grip pads inside clawHead
  const CAPTURE_DROP = 1.33; // Exact vertical extension to cradle prize resting on floor

  // -------------------------------------------------------------------------
  // Subtle Studio Floor & Dynamic Contact Shadow
  // -------------------------------------------------------------------------
  const shadowTex = createSoftShadowTexture();
  const prizeShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.25, depthWrite: false })
  );
  prizeShadow.rotation.x = -Math.PI / 2;
  prizeShadow.position.set(0, FLOOR_Y, 0);
  scene.add(prizeShadow);

  const gantryShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 2.8),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.14, depthWrite: false })
  );
  gantryShadow.rotation.x = -Math.PI / 2;
  gantryShadow.position.set(0, FLOOR_Y - 0.01, 0);
  scene.add(gantryShadow);

  // Bottom center floor hairline removed per design direction

  // -------------------------------------------------------------------------
  // Subtle 3D Holiday Snowfall (soft bokeh depth particles, Hero & FAQs only)
  // -------------------------------------------------------------------------
  const [snowCanvas, snowCtx] = makeCanvas(64, 64);
  const snowGrad = snowCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  snowGrad.addColorStop(0, 'rgba(255,255,255,0.95)');
  snowGrad.addColorStop(0.4, 'rgba(235,244,255,0.45)');
  snowGrad.addColorStop(1, 'rgba(255,255,255,0)');
  snowCtx.fillStyle = snowGrad;
  snowCtx.fillRect(0, 0, 64, 64);
  const snowTex = new THREE.CanvasTexture(snowCanvas);

  const SNOW_COUNT = 115;
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  const snowMeta = [];
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 16;
    snowPos[i * 3 + 1] = (Math.random() - 0.5) * 8.5 + 0.4;
    snowPos[i * 3 + 2] = -4.5 + Math.random() * 6.5;
    snowMeta.push({
      speed: 0.24 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
      sway: 0.14 + Math.random() * 0.22,
    });
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    map: snowTex,
    size: 0.14,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  scene.add(snowPoints);

  // -------------------------------------------------------------------------
  // LAYER 1: Top edge left clear — pulley carriage slides freely across top
  // -------------------------------------------------------------------------

  // -------------------------------------------------------------------------
  // LAYER 2: MOVING HORIZONTAL CARRIAGE (Slides Left/Right Along Fixed Rail)
  // -------------------------------------------------------------------------
  const xCarriage = new THREE.Group();
  scene.add(xCarriage);

  // Machined aluminium trolley saddle
  const trolleyBody = new THREE.Mesh(makeRoundedBox(2.26, 0.24, 0.56, 4, 0.035), matMachinedAlum);
  trolleyBody.position.set(0, BEAM_Y - 0.30, 0);
  trolleyBody.castShadow = true;
  xCarriage.add(trolleyBody);

  // Underside black anodised mounting plate
  const trolleyPlate = new THREE.Mesh(makeRoundedBox(1.94, 0.08, 0.44, 3, 0.02), matAnodisedBlack);
  trolleyPlate.position.set(0, BEAM_Y - 0.44, 0);
  xCarriage.add(trolleyPlate);

  // Twin pulley wheels that ACTUALLY ROTATE as the carriage moves horizontally
  const pulleyWheels = [];
  for (const px of [-0.94, 0.94]) {
    const wGroup = new THREE.Group();
    wGroup.position.set(px, BEAM_Y - 0.06, 0.37);
    const tire = makeCyl(0.24, 0.24, 0.11, matAnodisedBlack, 40);
    tire.rotation.x = Math.PI / 2;
    wGroup.add(tire);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.028, 16, 48), matMirrorChrome);
    rim.position.z = 0.04;
    wGroup.add(rim);
    // Machined spoke notches so rotation is visually perceptible!
    for (let k = 0; k < 4; k++) {
      const bolt = makeBolt(0.75);
      const ang = (k * Math.PI) / 2;
      bolt.position.set(Math.cos(ang) * 0.115, Math.sin(ang) * 0.115, 0.058);
      wGroup.add(bolt);
    }
    const axle = makeCyl(0.055, 0.055, 0.18, matMirrorChrome, 24);
    axle.rotation.x = Math.PI / 2;
    wGroup.add(axle);
    xCarriage.add(wGroup);
    pulleyWheels.push(wGroup);
  }

  // Front trolley badge bolts
  for (const bx of [-0.46, 0.46]) {
    const b = makeBolt(0.9);
    b.position.set(bx, BEAM_Y - 0.30, 0.285);
    xCarriage.add(b);
  }

  // Upper spring anchor seat collars (machined aluminium + chrome snap ring)
  for (const sx of [-SPRING_X, SPRING_X]) {
    const seat = makeCyl(0.195, 0.185, 0.10, matMachinedAlum, 32);
    seat.position.set(sx, SPRING_TOP_Y + 0.04, 0);
    xCarriage.add(seat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.02, 12, 36), matMirrorChrome);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(sx, SPRING_TOP_Y, 0);
    xCarriage.add(ring);
  }

  // Upper stationary chrome piston guide sleeve (center)
  const upperPistonSleeve = makeCyl(0.11, 0.11, 0.42, matAnodisedBlack, 32);
  upperPistonSleeve.position.set(0, BEAM_Y - 0.62, 0);
  xCarriage.add(upperPistonSleeve);

  // Subtle crimson LED/laser power indicator strip recessed into carriage face
  const statusLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.026, 0.02),
    new THREE.MeshBasicMaterial({ color: 0xe61c3d })
  );
  statusLed.position.set(0, BEAM_Y - 0.30, 0.285);
  xCarriage.add(statusLed);

  // -------------------------------------------------------------------------
  // LAYER 3: TWIN HELICAL SPRINGS (Constant Round Stainless Wire!)
  //          + Telescopic Mirror Chrome Inner Dampers
  // -------------------------------------------------------------------------
  const springLeft = createDynamicSpring({ material: matStainless });
  springLeft.mesh.position.set(-SPRING_X, SPRING_TOP_Y, 0);
  xCarriage.add(springLeft.mesh);

  const springRight = createDynamicSpring({ material: matStainless });
  springRight.mesh.position.set(SPRING_X, SPRING_TOP_Y, 0);
  xCarriage.add(springRight.mesh);

  // Inner telescopic mirror-chrome guide rod along central axis
  const centerRodMesh = makeCyl(0.056, 0.056, 1.0, matMirrorChrome, 28);
  xCarriage.add(centerRodMesh);

  // -------------------------------------------------------------------------
  // LAYER 4: LOWER YOKE, ACTUATOR & GLASS DAMPER COLLAR
  //          (Hangs from springs & swings slightly on inertia!)
  // -------------------------------------------------------------------------
  const lowerPivot = new THREE.Group();
  xCarriage.add(lowerPivot);

  const lowerAssembly = new THREE.Group();
  lowerPivot.add(lowerAssembly);

  // Machined aluminium horizontal yoke bridge connecting both springs + center actuator
  const yokeBridge = new THREE.Mesh(makeRoundedBox(1.78, 0.16, 0.36, 4, 0.03), matMachinedAlum);
  yokeBridge.position.set(0, 0, 0);
  yokeBridge.castShadow = true;
  lowerAssembly.add(yokeBridge);

  // Chamfered CNC weight-reduction pockets recessed on both sides of the yoke bridge
  for (const px of [-0.46, 0.46]) {
    const pocket = new THREE.Mesh(makeRoundedBox(0.24, 0.075, 0.025, 2, 0.012), matAnodisedBlack);
    pocket.position.set(px, 0, 0.172);
    lowerAssembly.add(pocket);
    const pocketBack = pocket.clone();
    pocketBack.position.z = -0.172;
    lowerAssembly.add(pocketBack);
  }

  // Laser-etched MKAVS // M-01 front nameplate inlaid on yoke bridge
  const yokePlate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.115),
    new THREE.MeshStandardMaterial({
      map: yokePlateTex,
      roughness: 0.32,
      metalness: 0.72,
    })
  );
  yokePlate.position.set(0, 0, 0.184);
  lowerAssembly.add(yokePlate);

  // Actuator visual sub-group so capture recoil/vibration never feeds back into carriage physics
  const actuatorRig = new THREE.Group();
  lowerAssembly.add(actuatorRig);

  for (const sx of [-SPRING_X, SPRING_X]) {
    const lowSeat = makeCyl(0.185, 0.195, 0.10, matMachinedAlum, 32);
    lowSeat.position.set(sx, 0.09, 0);
    lowerAssembly.add(lowSeat);
    const snap = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.02, 12, 36), matMirrorChrome);
    snap.rotation.x = Math.PI / 2;
    snap.position.set(sx, 0.135, 0);
    lowerAssembly.add(snap);
    const endCap = makeBolt(0.95);
    endCap.position.set(sx, 0, 0.185);
    lowerAssembly.add(endCap);
  }

  // Glossy black anodised pneumatic actuator cylinder
  const actuatorHousing = makeCyl(0.245, 0.245, 0.62, matAnodisedBlack, 48);
  actuatorHousing.position.set(0, -0.34, 0);
  actuatorHousing.castShadow = true;
  actuatorRig.add(actuatorHousing);

  // Curved laser-etched hardware badge wrapping the front of the black anodised cylinder
  const badgeGeo = new THREE.CylinderGeometry(0.249, 0.249, 0.13, 32, 1, true, -Math.PI * 0.34, Math.PI * 0.68);
  const badgeMat = new THREE.MeshStandardMaterial({
    map: actuatorPlateTex,
    roughness: 0.28,
    metalness: 0.68,
    transparent: true,
    opacity: 0.96,
  });
  const actuatorBadge = new THREE.Mesh(badgeGeo, badgeMat);
  actuatorBadge.position.set(0, -0.205, 0);
  actuatorRig.add(actuatorBadge);

  // Machined chrome cooling fins/rings around the actuator body
  for (const fy of [-0.14, -0.27, -0.40, -0.53]) {
    const fin = new THREE.Mesh(new THREE.TorusGeometry(0.252, 0.024, 16, 48), matMirrorChrome);
    fin.rotation.x = Math.PI / 2;
    fin.position.y = fy;
    actuatorRig.add(fin);
  }

  // Diamond-knurled chrome machined grip band on lower actuator collar
  const matKnurlChrome = new THREE.MeshPhysicalMaterial({
    color: 0xdce0e6,
    metalness: 0.96,
    roughness: 0.58,
    roughnessMap: knurlMaps.roughnessMap,
    bumpMap: knurlMaps.bumpMap,
    bumpScale: 0.018,
    envMapIntensity: 1.25,
  });
  const knurlBand = makeCyl(0.253, 0.253, 0.095, matKnurlChrome, 56);
  knurlBand.position.set(0, -0.60, 0);
  actuatorRig.add(knurlBand);

  // Subtle crimson anodized accent collar
  const redCollar = new THREE.Mesh(new THREE.TorusGeometry(0.249, 0.012, 12, 48), matMetallicRed);
  redCollar.rotation.x = Math.PI / 2;
  redCollar.position.y = -0.335;
  actuatorRig.add(redCollar);

  // Transparent refractive glass damper sight ring (shows inner chrome piston!)
  const glassRing = makeCyl(0.215, 0.215, 0.18, matClearGlass, 48);
  glassRing.position.set(0, -0.74, 0);
  lowerAssembly.add(glassRing);
  const innerGlassRod = makeCyl(0.068, 0.068, 0.24, matMirrorChrome, 24);
  innerGlassRod.position.set(0, -0.74, 0);
  lowerAssembly.add(innerGlassRod);

  // Lower actuator end-cap flange
  const lowerFlange = makeCyl(0.24, 0.20, 0.09, matMachinedAlum, 36);
  lowerFlange.position.set(0, -0.87, 0);
  lowerAssembly.add(lowerFlange);

  // Sliding actuator collar that physically pushes the linkage bars
  const linkageCollar = makeCyl(0.19, 0.19, 0.09, matMirrorChrome, 32);
  linkageCollar.position.set(0, -0.98, 0);
  lowerAssembly.add(linkageCollar);

  // -------------------------------------------------------------------------
  // LAYER 5: CLAW HEAD & 3 ARTICULATED BEVELLED CHROME FINGERS
  // -------------------------------------------------------------------------
  const clawHead = new THREE.Group();
  clawHead.position.set(0, -1.06, 0);
  lowerAssembly.add(clawHead);

  // Outer sculpted crown ring + inner machined flange
  const crownOuter = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.058, 22, 64), matBrushedChrome);
  crownOuter.rotation.x = Math.PI / 2;
  crownOuter.castShadow = true;
  clawHead.add(crownOuter);

  const crownInner = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.028, 16, 56), matMachinedAlum);
  crownInner.rotation.x = Math.PI / 2;
  crownInner.position.y = 0.03;
  clawHead.add(crownInner);

  const hubDisc = makeCyl(0.26, 0.22, 0.12, matAnodisedBlack, 36);
  hubDisc.position.y = 0.02;
  clawHead.add(hubDisc);

  // Shared bevelled CAD jaw profile shapes (precisely calibrated to hug r=0.37 glass core!)
  const upperJawGeo = createBevelShape(
    [
      [-0.08, 0.11],
      [0.14, 0.06],
      [0.32, -0.22],
      [0.31, -0.44],
      [0.17, -0.46],
      [0.16, -0.24],
      [0.02, -0.05],
      [-0.08, -0.01],
    ],
    0.09,
    0.022
  );

  const lowerJawGeo = createBevelShape(
    [
      [-0.04, 0.06],
      [0.08, 0.02],
      [-0.14, -0.26],
      [-0.50, -0.46],
      [-0.60, -0.37],
      [-0.24, -0.17],
      [-0.08, -0.04],
    ],
    0.08,
    0.02
  );

  const fingerRigs = [];
  for (let i = 0; i < 3; i++) {
    const yaw = (i * Math.PI * 2) / 3 + Math.PI / 6; // Offset so 2 jaws frame hero cleanly
    const mount = new THREE.Group();
    mount.rotation.y = yaw;
    clawHead.add(mount);

    // Radial machined clevis spoke from hub to outer ring
    connectBar(mount, [0.22, 0.02, 0], [0.74, 0, 0], 0.042, matMachinedAlum);

    // Outer shoulder clevis lug & pivot pin
    const shoulder = new THREE.Mesh(makeRoundedBox(0.16, 0.16, 0.22, 3, 0.025), matMachinedAlum);
    shoulder.position.set(0.68, 0, 0);
    mount.add(shoulder);

    const sPin = makeCyl(0.052, 0.052, 0.27, matMirrorChrome, 24);
    sPin.rotation.x = Math.PI / 2;
    sPin.position.set(0.68, 0, 0);
    mount.add(sPin);

    // Articulated upper jaw pivot
    const pivot = new THREE.Group();
    pivot.position.set(0.68, 0, 0);
    mount.add(pivot);

    const upperJaw = new THREE.Mesh(upperJawGeo, matBrushedChrome);
    upperJaw.castShadow = true;
    pivot.add(upperJaw);

    // Chamfered CNC weight-reduction pocket inlays on both faces of upper jaw arm
    const jawPocket = new THREE.Mesh(makeRoundedBox(0.085, 0.145, 0.145, 2, 0.012), matAnodisedBlack);
    jawPocket.position.set(0.165, -0.17, 0);
    jawPocket.rotation.z = 0.42;
    pivot.add(jawPocket);

    // Subtle brushed elbow clevis joint & pin
    const elbowPin = makeCyl(0.046, 0.046, 0.20, matMachinedAlum, 24);
    elbowPin.rotation.x = Math.PI / 2;
    elbowPin.position.set(0.24, -0.42, 0);
    pivot.add(elbowPin);

    const elbowCap = makeCyl(0.072, 0.072, 0.15, matAnodisedBlack, 24);
    elbowCap.rotation.x = Math.PI / 2;
    elbowCap.position.set(0.24, -0.42, 0);
    pivot.add(elbowCap);

    // Lower curved talon link
    const lowerJaw = new THREE.Mesh(lowerJawGeo, matBrushedChrome);
    lowerJaw.position.set(0.24, -0.42, 0);
    lowerJaw.castShadow = true;
    pivot.add(lowerJaw);

    // Precision micro-grip rubberized pad facing inward right against r=0.37 glass core
    const gripPad = new THREE.Mesh(makeRoundedBox(0.11, 0.14, 0.12, 3, 0.025), matGripPad);
    gripPad.position.set(-0.30, -0.82, 0);
    gripPad.rotation.z = 0.72;
    pivot.add(gripPad);

    // Secondary mechanical push-bar connecting sliding collar to jaw top horn
    const pushBar = makeCyl(0.019, 0.019, 1, matMirrorChrome, 14);
    mount.add(pushBar);

    fingerRigs.push({ pivot, pushBar, mount });
  }

  // Helper to orient parallelogram push-bar from sliding collar to finger horn
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const tmpD = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  function updateFingerLinkages(openAngles) {
    const collarYOffset = 0.08 - (openAngles[0] + openAngles[1] + openAngles[2]) * 0.06;
    linkageCollar.position.y = -0.98 + collarYOffset;

    for (let i = 0; i < fingerRigs.length; i++) {
      const rig = fingerRigs[i];
      // Positive Z rotation swings finger outward cleanly
      rig.pivot.rotation.z = openAngles[i] * 0.56;

      // Local anchor on sliding collar -> horn inside finger pivot
      tmpA.set(0.18, 0.08 + collarYOffset, 0);
      const ang = rig.pivot.rotation.z;
      const hx = -0.02;
      const hy = 0.085;
      tmpB.set(
        0.68 + hx * Math.cos(ang) - hy * Math.sin(ang),
        hx * Math.sin(ang) + hy * Math.cos(ang),
        0
      );
      tmpD.subVectors(tmpB, tmpA);
      const len = tmpD.length();
      rig.pushBar.scale.set(1, len, 1);
      rig.pushBar.position.copy(tmpA).add(tmpB).multiplyScalar(0.5);
      rig.pushBar.quaternion.setFromUnitVectors(upVec, tmpD.normalize());
    }
  }

  // -------------------------------------------------------------------------
  // LAYER 6: CENTRAL MKAVS 3D EMBOSSED LOGO MEDALLION
  //          Milled obsidian-glass + diamond-knurled chrome coin housing with
  //          real PBR embossed wolf & Polaris star relief from mkavs-logo.png
  // -------------------------------------------------------------------------
  const prize = new THREE.Group();
  scene.add(prize);

  // Instant clean fallback enamel material with all map slots populated so shader compiles ONCE
  const makeSolidTex = (r, g, b) => {
    const [c, ctx] = makeCanvas(1, 1);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, 0, 1, 1);
    return new THREE.CanvasTexture(c);
  };
  const initColorTex = makeSolidTex(200, 23, 51);
  initColorTex.colorSpace = THREE.SRGBColorSpace;
  const matMedallionFace = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: initColorTex,
    bumpMap: makeSolidTex(128, 128, 128),
    bumpScale: 0.022,
    roughnessMap: makeSolidTex(66, 66, 66),
    metalnessMap: makeSolidTex(72, 72, 72),
    metalness: 1.0,
    roughness: 1.0,
    clearcoat: 0.45,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.48,
  });

  // Build embossed color, bump, metalness & roughness maps from the 2D logo
  function applyLogoMapsFromImage(img) {
    const size = 512;
    const [srcC, srcCtx] = makeCanvas(size, size);
    srcCtx.fillStyle = '#c81733';
    srcCtx.fillRect(0, 0, size, size);
    // Draw centered slightly inset so outer bevel ring never clips the star/wolf
    const inset = size * 0.03;
    srcCtx.drawImage(img, inset, inset, size - inset * 2, size - inset * 2);
    const srcData = srcCtx.getImageData(0, 0, size, size);
    const d = srcData.data;

    const [colC, colCtx] = makeCanvas(size, size);
    const [bumpC, bumpCtx] = makeCanvas(size, size);
    const [roughC, roughCtx] = makeCanvas(size, size);
    const [metalC, metalCtx] = makeCanvas(size, size);

    const colImg = colCtx.createImageData(size, size);
    const bumpImg = bumpCtx.createImageData(size, size);
    const roughImg = roughCtx.createImageData(size, size);
    const metalImg = metalCtx.createImageData(size, size);

    for (let i = 0; i < d.length; i += 4) {
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      // Detect crisp white wolf/moon/star emblem pixels against crimson red disc
      const whiteness = Math.max(0, Math.min(1, (Math.min(g, b) - 70) / 145));

      // Color: deep metallic crimson enamel (#b90e29) vs mirror-silver chrome wolf (#eef0f4)
      colImg.data[i] = Math.round(185 * (1 - whiteness) + 238 * whiteness);
      colImg.data[i + 1] = Math.round(14 * (1 - whiteness) + 240 * whiteness);
      colImg.data[i + 2] = Math.round(41 * (1 - whiteness) + 244 * whiteness);
      colImg.data[i + 3] = 255;

      // Embossed bump height: raised wolf/star proud of lacquer surface
      const h = Math.round(58 + whiteness * 197);
      bumpImg.data[i] = h;
      bumpImg.data[i + 1] = h;
      bumpImg.data[i + 2] = h;
      bumpImg.data[i + 3] = 255;

      // Roughness: crisp gloss enamel (~0.26) vs polished chrome relief (~0.08)
      const rv = Math.round(66 * (1 - whiteness) + 20 * whiteness);
      roughImg.data[i] = rv;
      roughImg.data[i + 1] = rv;
      roughImg.data[i + 2] = rv;
      roughImg.data[i + 3] = 255;

      // Metalness: rich non-washed crimson enamel (~0.28) vs crisp silver/chrome wolf (0.88)
      const mv = Math.round(72 * (1 - whiteness) + 225 * whiteness);
      metalImg.data[i] = mv;
      metalImg.data[i + 1] = mv;
      metalImg.data[i + 2] = mv;
      metalImg.data[i + 3] = 255;
    }

    colCtx.putImageData(colImg, 0, 0);
    bumpCtx.putImageData(bumpImg, 0, 0);
    roughCtx.putImageData(roughImg, 0, 0);
    metalCtx.putImageData(metalImg, 0, 0);

    // Slight bevel softness on bump map so raised edges catch liquid studio highlights!
    const [smoothBumpC, smoothBumpCtx] = makeCanvas(size, size);
    smoothBumpCtx.filter = 'blur(2.2px)';
    smoothBumpCtx.drawImage(bumpC, 0, 0);
    smoothBumpCtx.filter = 'none';

    const colorMap = new THREE.CanvasTexture(colC);
    colorMap.colorSpace = THREE.SRGBColorSpace;
    const bumpMap = new THREE.CanvasTexture(smoothBumpC);
    const roughnessMap = new THREE.CanvasTexture(roughC);
    const metalnessMap = new THREE.CanvasTexture(metalC);
    for (const tex of [colorMap, bumpMap, roughnessMap, metalnessMap]) {
      tex.anisotropy = 4;
      tex.needsUpdate = true;
    }

    matMedallionFace.map = colorMap;
    matMedallionFace.bumpMap = bumpMap;
    matMedallionFace.roughnessMap = roughnessMap;
    matMedallionFace.metalnessMap = metalnessMap;
  }

  const logoImg = new Image();
  logoImg.crossOrigin = 'anonymous';
  logoImg.onload = () => applyLogoMapsFromImage(logoImg);
  logoImg.src = './assets/mkavs-logo.png';

  // Heavy obsidian black glass coin body
  const MEDALLION_R = 0.44;
  const MEDALLION_THICK = 0.145;
  const medallionCore = makeCyl(MEDALLION_R, MEDALLION_R, MEDALLION_THICK - 0.015, matBlackGlass, 64);
  medallionCore.rotation.x = Math.PI / 2;
  medallionCore.castShadow = true;
  prize.add(medallionCore);

  // Diamond-knurled mirror-chrome coin perimeter band (luxury milled edge!)
  const coinEdge = new THREE.Mesh(
    new THREE.CylinderGeometry(MEDALLION_R + 0.016, MEDALLION_R + 0.016, MEDALLION_THICK - 0.04, 72, 1, true),
    matKnurlChrome
  );
  coinEdge.rotation.x = Math.PI / 2;
  coinEdge.castShadow = true;
  prize.add(coinEdge);

  // Front & back chamfered mirror-chrome outer bezel rims + crimson inner pinstripe rings
  for (const side of [1, -1]) {
    const outerRim = new THREE.Mesh(new THREE.TorusGeometry(MEDALLION_R + 0.008, 0.028, 18, 72), matMirrorChrome);
    outerRim.position.z = side * (MEDALLION_THICK * 0.46);
    outerRim.castShadow = true;
    prize.add(outerRim);

    const innerPin = new THREE.Mesh(new THREE.TorusGeometry(MEDALLION_R - 0.028, 0.009, 12, 64), matMetallicRed);
    innerPin.position.z = side * (MEDALLION_THICK * 0.50);
    prize.add(innerPin);

    // Embossed logo disc face (rotated cleanly on back side so wolf is upright on both faces!)
    const face = new THREE.Mesh(new THREE.CircleGeometry(MEDALLION_R - 0.026, 64), matMedallionFace);
    face.position.z = side * (MEDALLION_THICK * 0.505);
    if (side === -1) face.rotation.y = Math.PI;
    prize.add(face);
  }

  // -------------------------------------------------------------------------
  // 7. Second-Order Damped Spring-Damper Physics Engine
  // -------------------------------------------------------------------------
  function createSpringVal(initial, stiffness, damping) {
    return { x: initial, v: 0, k: stiffness, c: damping };
  }
  function stepSpring(s, target, dt) {
    const a = s.k * (target - s.x) - s.c * s.v;
    s.v += a * dt;
    s.x += s.v * dt;
    return s.x;
  }

  const carriageX = createSpringVal(0, 32, 8.8); // Heavy horizontal gantry mass
  const dropSpring = createSpringVal(0, 38, 9.2); // Vertical spring carriage extension
  const swaySpring = createSpringVal(0, 22, 3.8); // Pendulum inertia swing
  const prizeSwingX = createSpringVal(0, 28, 4.4); // Subtle delayed object sway inside claw
  const fingerSprings = [
    createSpringVal(0, 72, 12.0),
    createSpringVal(0, 68, 11.4),
    createSpringVal(0, 64, 10.8),
  ];

  // State machine for the 6-stage premium mechanical sequence
  const STAGE_LABELS = {
    idle: '01 / IDLE',
    release: '02 / RELEASE',
    descend: '03 / DESCEND',
    capture: '04 / CAPTURE',
    lift: '05 / LIFT',
    settle: '06 / SETTLE',
  };

  let stage = 'idle';
  let stageElapsed = 0;
  let lastStageName = '';
  let prizeCaptured = true;
  let prizePos = new THREE.Vector3(0, 0, 0);
  let prizeVelX = 0;
  let prizeVelY = 0;
  let prizeSpinVel = 0.18;
  let bounceCount = 0;
  let settledPrizeX = 0; // Fixed X coordinate of resting prize (NEVER reads live captured prizePos!)
  let vibrationAmp = 0;
  let releaseClicksDone = [false, false, false];
  let captureClicksDone = [false, false, false];
  let tensionSoundDone = false;
  let lastCarriageX = 0;
  let isHeroVisible = true;
  let rafId = null;

  // Hold-to-drag manual aim state
  let isDragging = false;
  let dragStartClientX = 0;
  let dragStartClientY = 0;
  let dragStartCarriageX = 0;
  let dragMoved = false;
  let touchMovedVertical = false;
  let dragTargetX = null;
  let lastTouchTargetX = null;
  let tiltActive = false;
  let tiltSmoothed = 0;
  let tiltTargetX = null;
  let tiltListenerAttached = false;
  const getMaxTravelX = () => (camera.aspect < 0.72 ? 1.05 : 1.75);

  function applyTiltDeg(rawTiltDeg) {
    // Deadzone of 2.5deg to avoid micro-tremor jitter; full travel at +-26deg
    const adjusted = Math.abs(rawTiltDeg) < 2.5 ? 0 : rawTiltDeg;
    const norm = Math.max(-1, Math.min(1, adjusted / 26));
    tiltSmoothed = tiltSmoothed * 0.78 + norm * 0.22;
    tiltActive = true;
    const limit = getMaxTravelX();
    tiltTargetX = tiltSmoothed * limit;

    // If user actively tilts phone (>4deg), let tilt take over from previous static touch position
    if (Math.abs(rawTiltDeg) > 4) {
      lastTouchTargetX = null;
    }
  }

  let hasOrientationReading = false;
  function handleDeviceOrientation(e) {
    if (typeof e.gamma !== 'number' && typeof e.beta !== 'number') return;
    hasOrientationReading = true;
    const angle = window.screen?.orientation?.angle ?? window.orientation ?? 0;
    let rawTiltDeg = e.gamma ?? 0;
    if (angle === 90) rawTiltDeg = e.beta ?? 0;
    else if (angle === -90 || angle === 270) rawTiltDeg = -(e.beta ?? 0);
    applyTiltDeg(rawTiltDeg);
  }

  const isMobileMotionDevice = () =>
    typeof window !== 'undefined' &&
    (window.innerWidth <= 760 || 'ontouchstart' in window || navigator.maxTouchPoints > 0);

  let motionBaseY = null;
  let motionBaseZ = null;
  let lastJerkAt = 0;

  function handleDeviceMotion(e) {
    // 1. Mobile-only light vertical spring bounce when user jerks the phone up/down
    if (isMobileMotionDevice() && !reducedMotion && introSettled && stage === 'idle' && smoothScroll < 0.35) {
      const lin = e.acceleration;
      let verticalJerk = 0;
      if (lin && typeof lin.y === 'number' && typeof lin.z === 'number') {
        verticalJerk = Math.abs(lin.y) >= Math.abs(lin.z) ? lin.y : lin.z;
      } else {
        const g = e.accelerationIncludingGravity;
        if (g && typeof g.y === 'number' && typeof g.z === 'number') {
          if (motionBaseY === null) {
            motionBaseY = g.y;
            motionBaseZ = g.z;
          } else {
            motionBaseY += (g.y - motionBaseY) * 0.22;
            motionBaseZ += (g.z - motionBaseZ) * 0.22;
          }
          const dy = g.y - motionBaseY;
          const dz = g.z - motionBaseZ;
          verticalJerk = Math.abs(dy) >= Math.abs(dz) ? dy : dz;
        }
      }

      const now = performance.now();
      if (Math.abs(verticalJerk) > 1.8 && now - lastJerkAt > 90) {
        lastJerkAt = now;
        const impulse = Math.max(-1.6, Math.min(1.6, -verticalJerk * 0.22));
        dropSpring.v = Math.max(-2.2, Math.min(2.2, dropSpring.v + impulse));
      }
    }

    // 2. Fallback horizontal tilt if DeviceOrientation is unavailable
    if (hasOrientationReading) return;
    const g = e.accelerationIncludingGravity;
    if (!g || typeof g.x !== 'number') return;
    const angle = window.screen?.orientation?.angle ?? window.orientation ?? 0;
    let gx = -g.x;
    if (angle === 90) gx = g.y ?? 0;
    else if (angle === -90 || angle === 270) gx = -(g.y ?? 0);
    const approxDeg = Math.asin(Math.max(-1, Math.min(1, gx / 9.81))) * (180 / Math.PI);
    applyTiltDeg(approxDeg);
  }

  function attachTiltListeners() {
    if (tiltListenerAttached) return;
    tiltListenerAttached = true;
    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
    if ('DeviceMotionEvent' in window) {
      window.addEventListener('devicemotion', handleDeviceMotion, { passive: true });
    }
  }

  function enableTiltSensor() {
    if (tiltListenerAttached || typeof window === 'undefined') return;
    const needsOrientPerm = typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function';
    const needsMotionPerm = typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function';

    if (needsOrientPerm || needsMotionPerm) {
      const reqs = [];
      if (needsOrientPerm) reqs.push(DeviceOrientationEvent.requestPermission().catch(() => 'denied'));
      if (needsMotionPerm) reqs.push(DeviceMotionEvent.requestPermission().catch(() => 'denied'));
      Promise.all(reqs).then((results) => {
        if (results.some((r) => r === 'granted')) attachTiltListeners();
      });
    } else if ('DeviceOrientationEvent' in window || 'DeviceMotionEvent' in window) {
      attachTiltListeners();
    }
  }

  const needsIOSMotionPerm =
    (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') ||
    (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function');

  if (!needsIOSMotionPerm) {
    enableTiltSensor();
  } else {
    window.addEventListener('touchstart', enableTiltSensor, { once: true, passive: true });
  }

  let pointer = { x: 0, y: 0 };
  let targetScroll = 0;
  let smoothScroll = 0;
  const clock = new THREE.Clock();

  // Smooth zero-bounce intro descent from top edge
  const INTRO_START_Y = 4.6;
  const INTRO_DURATION = 1.35;
  let preloaderEl = document.getElementById('mkavsPreloader');
  let introProgress = reducedMotion ? 1 : 0;
  let introOffsetY = reducedMotion ? 0 : INTRO_START_Y;
  let introSettled = Boolean(reducedMotion);
  xCarriage.position.y = introOffsetY;

  // Services-page one-way medallion drop (falls cleanly off-screen, never recaptured!)
  let pageDropState = 'held'; // 'held' | 'dropping' | 'gone'
  let pageDropElapsed = 0;

  // FAQs-page medallion pickup & carry-away sequence
  let faqState = 'idle'; // 'idle' | 'waiting' | 'descend' | 'grab' | 'lift' | 'exit' | 'done'
  let faqElapsed = 0;

  function setStage(next) {
    stage = next;
    stageElapsed = 0;
    if (statusEl && STAGE_LABELS[next] && next !== lastStageName) {
      statusEl.textContent = STAGE_LABELS[next];
      lastStageName = next;
    }
    const hero = document.querySelector('.hero');
    if (hero) hero.classList.toggle('is-playing', next !== 'idle');
    if (hintEl) {
      if (next === 'idle') hintEl.textContent = 'DRAG TO AIM · TAP TO PLAY THE CLAW';
      else if (next === 'release') hintEl.textContent = 'RELEASING OBJECT';
      else if (next === 'descend') hintEl.textContent = 'TRACKING & DESCENDING';
      else if (next === 'capture') hintEl.textContent = 'ENGAGING LOCK';
      else if (next === 'lift') hintEl.textContent = 'RETRIEVING PAYLOAD';
      else if (next === 'settle') hintEl.textContent = 'SETTLING CARRIAGE';
    }
  }

  function triggerSequence() {
    if (reducedMotion || stage !== 'idle' || !introSettled || smoothScroll > 0.08) return;
    setStage('release');
    prizeCaptured = false;
    bounceCount = 0;
    releaseClicksDone = [false, false, false];
    captureClicksDone = [false, false, false];
    tensionSoundDone = false;
    dragTargetX = null;

    // Detach prize at exact world position so gravity & lateral bounce take over seamlessly
    const worldP = prize.getWorldPosition(new THREE.Vector3());
    prizePos.copy(worldP);
    prizeVelY = -0.15;

    // Interactive lateral deflection: inherit carriage momentum + subtle off-center bounce kick
    const kickDir = Math.abs(carriageX.v) > 0.15 ? Math.sign(carriageX.v) : Math.random() > 0.5 ? 1 : -1;
    // Kick slightly inward when near edge rails so object stays well inside reach
    const safeDir = worldP.x > 0.85 ? -1 : worldP.x < -0.85 ? 1 : kickDir;
    prizeVelX = Math.max(-1.85, Math.min(1.85, carriageX.v * 0.55 + safeDir * (0.65 + Math.random() * 0.55)));
    settledPrizeX = worldP.x;
    prizeSpinVel = 1.6 + Math.abs(prizeVelX) * 0.9;
    audio.playClick(0.28, 1540);
  }

  // Event listeners
  window.addEventListener(
    'scroll',
    () => {
      targetScroll = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    },
    { passive: true }
  );
  const unlockAudioOnce = () => audio.unlock();
  window.addEventListener('pointerdown', unlockAudioOnce, { passive: true });
  window.addEventListener('touchstart', unlockAudioOnce, { passive: true });
  window.addEventListener('keydown', unlockAudioOnce, { passive: true });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'touch') {
        lastTouchTargetX = null;
        pointer.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        pointer.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      }
      if (isDragging && stage === 'idle') {
        const dxPx = e.clientX - dragStartClientX;
        const dyPx = e.clientY - dragStartClientY;
        if (Math.abs(dyPx) > 10 && Math.abs(dyPx) > Math.abs(dxPx)) {
          touchMovedVertical = true;
        }
        if (!touchMovedVertical && Math.abs(dxPx) > 5) {
          dragMoved = true;
        }
        if (dragMoved && !touchMovedVertical) {
          const limit = getMaxTravelX();
          const worldWidth = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.aspect;
          const travelWorld = (dxPx / Math.max(1, window.innerWidth)) * worldWidth;
          dragTargetX = Math.max(-limit, Math.min(limit, dragStartCarriageX + travelWorld));
          if (e.pointerType === 'touch') {
            lastTouchTargetX = dragTargetX;
          }
        }
      }
    },
    { passive: true }
  );
  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    const wasTap = !dragMoved && !touchMovedVertical;
    if (e.pointerType === 'touch' && dragMoved && dragTargetX !== null) {
      lastTouchTargetX = dragTargetX;
    }
    isDragging = false;
    if (wasTap) {
      triggerSequence();
    }
    dragMoved = false;
    touchMovedVertical = false;
  });
  window.addEventListener('pointercancel', () => {
    isDragging = false;
    dragMoved = false;
    touchMovedVertical = false;
  });
  window.addEventListener('pointerleave', (e) => {
    if (!isDragging && e.pointerType !== 'touch') {
      pointer.x = 0;
      pointer.y = 0;
    }
  });
  window.addEventListener('resize', () => {
    updateCameraFraming();
    if (reducedMotion) startLoop();
  });

  reducedMotionQuery?.addEventListener?.('change', (e) => {
    reducedMotion = e.matches;
    if (reducedMotion) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      startLoop();
    } else {
      startLoop();
    }
  });

  // Trigger claw sequence on hero tap, OR hold-and-drag to aim manually (only on Hero!)
  const heroEl = document.querySelector('.hero-slide') || document.querySelector('.hero');
  if (heroEl) {
    heroEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button, .coin, .sound-toggle')) return;
      if (stage !== 'idle' || smoothScroll > 0.08) return;
      isDragging = true;
      dragMoved = false;
      touchMovedVertical = false;
      dragStartClientX = e.clientX;
      dragStartClientY = e.clientY;
      dragStartCarriageX = carriageX.x;
    });
  }

  // External slide progress override (0=Hero, 1=Services, 2=Work, 3=About+Relationships, 4=FAQs+Footer)
  let manualProgressMode = false;
  let faqScrollTop = 0;
  let faqScrollDismiss = 0;
  function setSlideProgress(p) {
    manualProgressMode = true;
    targetScroll = Math.max(0, Math.min(4, p));
    smoothScroll = targetScroll;
    if (reducedMotion) startLoop();
  }
  function setFaqScrollTop(st) {
    faqScrollTop = Math.max(0, Number(st) || 0);
    if (reducedMotion) startLoop();
  }

  // Keep fixed topmost 3D stage running smoothly across all scroll positions
  function startLoop() {
    if (rafId !== null) return;
    clock.getDelta();
    rafId = requestAnimationFrame(animate);
  }

  // Sound toggle button wiring (muted by default!)
  if (soundBtn) {
    soundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = audio.setEnabled(!audio.isEnabled());
      soundBtn.setAttribute('aria-pressed', String(next));
      soundBtn.classList.toggle('is-on', next);
      soundBtn.querySelector('.sound-label').textContent = next ? 'SOUND: ON' : 'SOUND: OFF';
    });
  }

  setStage('idle');

  // -------------------------------------------------------------------------
  // 8. Main Animation Loop
  // -------------------------------------------------------------------------
  const worldClawCenter = new THREE.Vector3();
  const desiredPrizePos = new THREE.Vector3();

  function animate() {
    if (!isHeroVisible) {
      rafId = null;
      return;
    }
    if (reducedMotion) {
      rafId = null;
    } else {
      rafId = requestAnimationFrame(animate);
    }
    const dt = Math.min(clock.getDelta(), 0.033);
    const t = clock.elapsedTime;
    stageElapsed += dt;

    if (!manualProgressMode) {
      smoothScroll += (targetScroll - smoothScroll) * Math.min(1, dt * 7.5);
    }
    if (typeof onScrollProgress === 'function') {
      onScrollProgress(smoothScroll);
    }
    const inTransition = smoothScroll > 0.04;
    const scrollDrop = 0;

    // Simultaneously scale down claw (1.00 -> 0.72) as it rolls to Slide 2,
    // offsetting Y by wheelPinY * (1 - clawScale) so wheels stay pinned to top edge!
    const sT = Math.max(0, Math.min(1, smoothScroll));
    const scaleEase = sT < 0.5 ? 4 * sT * sT * sT : 1 - Math.pow(-2 * sT + 2, 3) / 2;
    const clawScale = 1 - 0.28 * scaleEase;
    const wheelPinY = BEAM_Y - 0.06;
    xCarriage.scale.setScalar(clawScale);
    prize.scale.setScalar(pageDropState === 'held' ? clawScale : Math.min(prize.scale.x, clawScale));

    // Only pause rendering while the preloader is still solid opaque white;
    // start the hydraulic descent as soon as .is-zooming begins so it glides in with the reveal!
    if (preloaderEl && !preloaderEl.isConnected) {
      preloaderEl = null;
    }
    const preloaderBlocking =
      Boolean(preloaderEl) && !preloaderEl.classList.contains('is-zooming') && !reducedMotion;

    // Mobile FAQs: lightly scrolling down slides the claw smoothly up and off-screen
    const shouldHideOnMobileFaq = window.innerWidth <= 760 && smoothScroll >= 3.48 && faqScrollTop > 4;
    faqScrollDismiss += ((shouldHideOnMobileFaq ? 1 : 0) - faqScrollDismiss) * Math.min(1, dt * 8.5);
    const faqHideOffsetY = reducedMotion ? (shouldHideOnMobileFaq ? 4.8 : 0) : faqScrollDismiss * 4.8;

    // 0. Smooth zero-bounce hydraulic intro descent from top
    if (!introSettled) {
      if (!preloaderBlocking) {
        introProgress = Math.min(1, introProgress + dt / INTRO_DURATION);
      }
      const easeOut = 1 - Math.pow(1 - introProgress, 3);
      introOffsetY = INTRO_START_Y * (1 - easeOut);
      if (introProgress >= 1) {
        introOffsetY = 0;
        introSettled = true;
      }
      xCarriage.position.y = introOffsetY + wheelPinY * (1 - clawScale) + faqHideOffsetY;
    } else {
      xCarriage.position.y = wheelPinY * (1 - clawScale) + faqHideOffsetY;
    }

    // Parked left-side X on Services page (nudged slightly back right)
    const aspect = host.clientWidth / Math.max(1, host.clientHeight);
    const parkedLeftX = aspect < 0.78 ? -1.12 : aspect < 1.15 ? -2.15 : -3.28;

    // Smooth oil-damped carriage physics during transition
    // Responsive spring while touch-dragging or tilting so the claw follows smoothly without lag
    const activeTouchDrag = isDragging && dragMoved && !touchMovedVertical;
    carriageX.k = inTransition ? 22 : activeTouchDrag ? 140 : tiltActive ? 48 : 32;
    carriageX.c = inTransition ? 9.4 : activeTouchDrag ? 22 : tiltActive ? 11.5 : 8.8;

    // 1. Horizontal Carriage:
    //    - 0 -> 1: subtle roll right as Hero exits left, then parks on left side of Services
    //    - 1 -> 3: exits smoothly off-screen left across Work & About
    //    - 3.55 -> 4 (FAQs): rolls in above bottom-left FAQs, picks up medallion, stays & follows cursor!
    const maxTravelX = 1.75;
    let targetX = pointer.x * maxTravelX;
    if (inTransition) {
      isDragging = false;
      dragTargetX = null;
      if (stage !== 'idle') {
        setStage('idle');
      }
      if (smoothScroll <= 1.0) {
        if (smoothScroll < 0.28) {
          const t1 = Math.max(0, Math.min(1, (smoothScroll - 0.04) / 0.24));
          const e1 = t1 < 0.5 ? 2 * t1 * t1 : 1 - Math.pow(-2 * t1 + 2, 2) / 2;
          targetX = 0 + 0.55 * e1; // Subtle roll right as hero exits left
        } else {
          const t2 = Math.max(0, Math.min(1, (smoothScroll - 0.28) / 0.64));
          const e2 = t2 < 0.5 ? 4 * t2 * t2 * t2 : 1 - Math.pow(-2 * t2 + 2, 3) / 2;
          targetX = 0.55 + (parkedLeftX - 0.55) * e2; // Smooth glide to parked left position
        }
      } else if (smoothScroll < 3.55) {
        const t3 = Math.max(0, Math.min(1, smoothScroll - 1.0));
        const e3 = t3 < 0.5 ? 2 * t3 * t3 : 1 - Math.pow(-2 * t3 + 2, 2) / 2;
        targetX = parkedLeftX + (-9.5 - parkedLeftX) * e3; // Off-screen left across Work & About
      } else {
        // On FAQs: roll in to parkedLeftX, pick up medallion, then stay movable ONLY within the space above FAQs!
        if (faqState === 'hold') {
          const halfWorldW = camera.position.z * Math.tan(THREE.MathUtils.degToRad(19)) * aspect;
          const faqMinX = parkedLeftX - (aspect < 0.78 ? 0.52 : aspect < 1.15 ? 0.80 : 1.15);
          const faqMaxX = parkedLeftX + (aspect < 0.78 ? 0.52 : aspect < 1.15 ? 0.80 : 0.95);
          targetX = Math.max(faqMinX, Math.min(faqMaxX, pointer.x * halfWorldW));
        } else {
          targetX = parkedLeftX;
        }
      }
    } else if (stage === 'idle') {
      const limit = getMaxTravelX();
      if (dragTargetX !== null && isDragging) {
        targetX = Math.max(-limit, Math.min(limit, dragTargetX));
      } else if (lastTouchTargetX !== null) {
        targetX = Math.max(-limit, Math.min(limit, lastTouchTargetX));
      } else if (tiltActive && tiltTargetX !== null) {
        targetX = Math.max(-limit, Math.min(limit, tiltTargetX));
      } else {
        targetX = Math.max(-limit, Math.min(limit, pointer.x * limit));
      }
    } else if (stage === 'release') {
      targetX = Math.max(-maxTravelX, Math.min(maxTravelX, carriageX.x));
    } else if (stage === 'descend' || stage === 'capture' || stage === 'lift') {
      targetX = settledPrizeX;
    } else if (stage === 'settle') {
      const blend = Math.min(1, stageElapsed / 0.65);
      const ease = blend * blend * (3 - 2 * blend);
      targetX = settledPrizeX + (pointer.x * maxTravelX - settledPrizeX) * ease;
    }

    // One-way Services page coin drop: WAIT until slide 2 is complete AND claw has parked & stopped!
    const clawParked =
      smoothScroll >= 0.99 &&
      smoothScroll <= 1.08 &&
      Math.abs(carriageX.x - parkedLeftX) < 0.08 &&
      Math.abs(carriageX.v) < 0.22;

    if (clawParked && pageDropState === 'held') {
      if (reducedMotion) {
        pageDropState = 'gone';
        pageDropElapsed = 0;
        prize.visible = false;
        prizeCaptured = false;
        prizeVelY = 0;
        prizeVelX = 0;
      } else {
        pageDropState = 'dropping';
        pageDropElapsed = 0;
        prizeCaptured = false;
        const worldP = prize.getWorldPosition(new THREE.Vector3());
        prizePos.copy(worldP);
        prizeVelY = -0.3;
        prizeVelX = 0;
        prizeSpinVel = 1.3;
        audio.playClick(0.24, 1320);
        audio.playTing(0.14);
      }
    } else if (smoothScroll < 0.25 && pageDropState !== 'held') {
      // Scrolling back up to Hero restores the medallion cleanly for replay
      pageDropState = 'held';
      pageDropElapsed = 0;
      prize.visible = true;
      prizeCaptured = true;
      prizeVelY = 0;
      prizeVelX = 0;
    }

    // FAQs-page medallion pickup & stay-interactive state machine
    if (smoothScroll >= 3.55) {
      faqElapsed += dt;
      if (reducedMotion) {
        faqState = 'hold';
        faqElapsed = 0;
        prize.visible = true;
        prizeCaptured = true;
      } else if (faqState === 'idle') {
        faqState = 'waiting';
        faqElapsed = 0;
        prize.visible = true;
        prizeCaptured = false;
        prizePos.set(parkedLeftX, -0.35, 0);
        prize.rotation.set(0, 0, 0);
      } else if (
        faqState === 'waiting' &&
        smoothScroll >= 3.98 &&
        Math.abs(carriageX.x - parkedLeftX) < 0.14 &&
        Math.abs(carriageX.v) < 0.30
      ) {
        faqState = 'descend';
        faqElapsed = 0;
        audio.playSpringTension(-40);
      } else if (faqState === 'descend' && faqElapsed > 0.72 && Math.abs(dropSpring.x - 1.355) < 0.10) {
        faqState = 'grab';
        faqElapsed = 0;
      } else if (faqState === 'grab') {
        if (faqElapsed > 0.34 && !prizeCaptured) {
          prizeCaptured = true;
          vibrationAmp = 0.024;
          audio.playLock();
        }
        if (faqElapsed > 0.62) {
          faqState = 'lift';
          faqElapsed = 0;
          audio.playSpringTension(110);
        }
      } else if (faqState === 'lift' && faqElapsed > 0.85 && Math.abs(dropSpring.x - 0.04) < 0.12) {
        faqState = 'hold';
        faqElapsed = 0;
      }
    } else if (smoothScroll < 3.35 && faqState !== 'idle') {
      faqState = 'idle';
      faqElapsed = 0;
      if (pageDropState === 'gone') {
        prize.visible = false;
        prizeCaptured = false;
      }
    }

    const prevV = carriageX.v;
    const curX = reducedMotion
      ? ((carriageX.x = targetX), (carriageX.v = 0), targetX)
      : stepSpring(carriageX, targetX, dt);
    const accelX = reducedMotion ? 0 : (carriageX.v - prevV) / Math.max(0.001, dt);
    xCarriage.position.x = curX;

    // Couple pulley wheel rotation directly to horizontal carriage movement
    const dx = curX - lastCarriageX;
    lastCarriageX = curX;
    for (const w of pulleyWheels) {
      w.rotation.z -= dx / 0.24;
    }

    // 2. Determine target extension & staggered finger openings per stage
    let targetDrop = scrollDrop;
    let fingerTargets = [0.06, 0.06, 0.06];

    if (faqState !== 'idle' && smoothScroll >= 3.55) {
      if (faqState === 'waiting') {
        targetDrop = 0.06;
        fingerTargets = [1.0, 1.0, 1.0];
      } else if (faqState === 'descend') {
        targetDrop = 1.355;
        fingerTargets = [1.0, 1.0, 1.0];
      } else if (faqState === 'grab') {
        targetDrop = 1.36;
        fingerTargets = [0.03, 0.03, 0.03];
      } else {
        targetDrop = 0.04;
        fingerTargets = [0.03, 0.03, 0.03];
      }
    } else if (pageDropState === 'dropping' || pageDropState === 'gone') {
      pageDropElapsed += dt;
      targetDrop = 0.08;
      // Open all 3 fingers wide and keep them open after releasing medallion
      fingerTargets = [
        pageDropElapsed > 0.0 ? 1.0 : 0.05,
        pageDropElapsed > 0.05 ? 1.0 : 0.05,
        pageDropElapsed > 0.10 ? 1.0 : 0.05,
      ];
      if (pageDropState === 'dropping' && pageDropElapsed > 0.06) {
        prizeVelY -= 16.5 * dt;
        prizePos.y += prizeVelY * dt;
        if (prizePos.y < -6.8) {
          prize.visible = false;
          pageDropState = 'gone';
        }
      }
    } else if (stage === 'idle') {
      // Subtle breathing suspension oscillation
      targetDrop = scrollDrop + Math.sin(t * 0.9) * 0.028;
      fingerTargets = [0.05, 0.05, 0.05];
    } else if (stage === 'release') {
      // Fingers open staggered -> object drops with gravity & lateral bounce!
      fingerTargets = [
        stageElapsed > 0.0 ? 0.92 : 0.05,
        stageElapsed > 0.055 ? 0.92 : 0.05,
        stageElapsed > 0.11 ? 0.92 : 0.05,
      ];
      fingerTargets.forEach((ft, idx) => {
        if (ft > 0.5 && !releaseClicksDone[idx]) {
          releaseClicksDone[idx] = true;
          audio.playClick(0.18, 1280 + idx * 140);
        }
      });

      targetDrop = scrollDrop + 0.08;
      // Gravity + lateral bounce & rolling friction for the dropped obsidian glass object
      if (stageElapsed > 0.09) {
        prizeVelY -= 13.8 * dt;
        prizePos.y += prizeVelY * dt;
        prizePos.x += prizeVelX * dt;
        // Keep prize inside rail reach boundaries
        const maxPrizeX = 1.65;
        if (prizePos.x > maxPrizeX) {
          prizePos.x = maxPrizeX;
          prizeVelX = -Math.abs(prizeVelX) * 0.45;
        } else if (prizePos.x < -maxPrizeX) {
          prizePos.x = -maxPrizeX;
          prizeVelX = Math.abs(prizeVelX) * 0.45;
        }
        prizeSpinVel *= Math.pow(0.86, dt);

        const prizeMinY = FLOOR_Y + PRIZE_REST_OFFSET_Y;
        if (prizePos.y <= prizeMinY) {
          prizePos.y = prizeMinY;
          prizeVelX *= Math.pow(0.24, dt); // Rolling floor friction
          if (Math.abs(prizeVelY) > 0.45) {
            const impact = Math.min(1, Math.abs(prizeVelY) / 7.5);
            audio.playBounce(impact);
            if (bounceCount === 0) audio.playTing(0.12);
            prizeVelY = -prizeVelY * (bounceCount === 0 ? 0.40 : 0.20);
            prizeSpinVel += (bounceCount === 0 ? 0.85 : -0.35);
            bounceCount++;
          } else {
            prizeVelY = 0;
          }
        }
        settledPrizeX = Math.max(-maxTravelX, Math.min(maxTravelX, prizePos.x));
      }
      if (stageElapsed > 1.25 && Math.abs(prizeVelY) < 0.08) {
        prizeVelX = 0;
        settledPrizeX = Math.max(-maxTravelX, Math.min(maxTravelX, prizePos.x));
        setStage('descend');
      }
    } else if (stage === 'descend') {
      // FIRST slide horizontal carriage cleanly over off-center settledPrizeX, THEN extend down!
      const horizErr = Math.abs(carriageX.x - settledPrizeX);
      const aligned = horizErr < 0.14 || stageElapsed > 0.95;
      fingerTargets = [1.0, 1.0, 1.0];
      if (!aligned) {
        targetDrop = scrollDrop + 0.08;
      } else {
        if (!tensionSoundDone) {
          tensionSoundDone = true;
          audio.playSpringTension(-60);
        }
        targetDrop = CAPTURE_DROP;
        if (stageElapsed > 0.7 && Math.abs(dropSpring.x - targetDrop) < 0.08 && horizErr < 0.09) {
          setStage('capture');
        }
      }
    } else if (stage === 'capture') {
      targetDrop = CAPTURE_DROP + 0.02;
      // Individual staggered pneumatic jaw closure!
      fingerTargets = [
        stageElapsed > 0.0 ? 0.03 : 1.0,
        stageElapsed > 0.065 ? 0.03 : 1.0,
        stageElapsed > 0.13 ? 0.03 : 1.0,
      ];
      fingerTargets.forEach((ft, idx) => {
        if (ft < 0.1 && !captureClicksDone[idx]) {
          captureClicksDone[idx] = true;
          audio.playClick(0.24, 1020 + idx * 110);
        }
      });

      if (stageElapsed > 0.34 && !prizeCaptured) {
        prizeCaptured = true;
        vibrationAmp = 0.026; // Subtle crisp lock impulse applied ONLY to actuatorRig
        prizeSwingX.v += 0.45;
        audio.playLock();
      }
      if (stageElapsed > 0.62) {
        audio.playSpringTension(120);
        setStage('lift');
      }
    } else if (stage === 'lift') {
      targetDrop = scrollDrop + 0.06;
      fingerTargets = [0.03, 0.03, 0.03];
      if (stageElapsed > 1.1 && Math.abs(dropSpring.x - targetDrop) < 0.09) {
        setStage('settle');
      }
    } else if (stage === 'settle') {
      targetDrop = scrollDrop;
      fingerTargets = [0.05, 0.05, 0.05];
      if (stageElapsed > 0.72 && Math.abs(dropSpring.v) < 0.06) {
        setStage('idle');
      }
    }

    // 3. Step Vertical Extension & Mechanical Sway Springs (overdamped during lift/settle!)
    const curDrop = reducedMotion
      ? ((dropSpring.x = targetDrop), (dropSpring.v = 0), targetDrop)
      : stepSpring(dropSpring, targetDrop, dt);
    const springLen = REST_SPRING_LEN + curDrop;
    const flexX = Math.max(-0.20, Math.min(0.20, -accelX * 0.014));
    springLeft.update(springLen, flexX, 0);
    springRight.update(springLen, flexX, 0);

    // Update continuous telescopic mirror-chrome central guide rod
    const centerRodTop = BEAM_Y - 0.62;
    const lowerY = SPRING_TOP_Y - springLen;
    const rodH = Math.max(0.4, centerRodTop - (lowerY - 0.34));
    centerRodMesh.scale.y = rodH;
    centerRodMesh.position.y = centerRodTop - rodH * 0.5;

    // Position lowerPivot cleanly (ZERO high-frequency jitter on physics root!)
    lowerPivot.position.set(0, lowerY, 0);

    // Apply subtle visual lock impulse strictly to actuatorRig (zero feedback loop!)
    vibrationAmp *= Math.pow(0.0015, dt);
    if (vibrationAmp > 0.0005) {
      actuatorRig.position.set(Math.sin(t * 72) * vibrationAmp, Math.cos(t * 58) * vibrationAmp * 0.45, 0);
    } else {
      actuatorRig.position.set(0, 0, 0);
    }

    // Smooth overdamped pendulum inertia on horizontal acceleration
    swaySpring.c = stage === 'lift' || stage === 'settle' ? 7.2 : 4.6;
    const targetSway = Math.max(-0.14, Math.min(0.14, -accelX * 0.010));
    const sway = reducedMotion
      ? ((swaySpring.x = 0), (swaySpring.v = 0), 0)
      : stepSpring(swaySpring, targetSway, dt);
    lowerPivot.rotation.z = sway;

    // Slow poise yaw rotation of claw head
    clawHead.rotation.y = (reducedMotion ? 0 : Math.sin(t * 0.34) * 0.075) + curX * 0.09;

    // 4. Staggered finger articulation + mechanical push-bars
    const curOpens = fingerSprings.map((fs, idx) =>
      reducedMotion
        ? ((fs.x = fingerTargets[idx]), (fs.v = 0), fingerTargets[idx])
        : stepSpring(fs, fingerTargets[idx], dt)
    );
    updateFingerLinkages(curOpens);

    // 5. Update central MKAVS glass object position & delayed swing
    clawHead.updateMatrixWorld(true);
    worldClawCenter.set(0, CLAW_GRIP_LOCAL_Y, 0).applyMatrix4(clawHead.matrixWorld);

    if (prizeCaptured) {
      const pSwing = reducedMotion
        ? ((prizeSwingX.x = 0), (prizeSwingX.v = 0), 0)
        : stepSpring(prizeSwingX, -sway * 1.1, dt);
      desiredPrizePos.copy(worldClawCenter);
      if (!introSettled || reducedMotion) {
        // Keep medallion rigidly locked inside the jaws during the initial entrance drop or reduced motion
        prizePos.copy(desiredPrizePos);
      } else {
        prizePos.lerp(desiredPrizePos, Math.min(1, dt * 18));
      }
      prize.position.copy(prizePos);
      if (reducedMotion) {
        prize.rotation.set(0, 0, 0);
      } else {
        prize.rotation.z = pSwing + Math.sin(t * 0.5) * 0.03;
        // Showcase sway keeps the embossed mKavs wolf emblem clearly legible from the nearest face
        const targetYaw = Math.sin(t * 0.62) * 0.44 + pointer.x * 0.24;
        const yawErr = Math.atan2(Math.sin(targetYaw - prize.rotation.y), Math.cos(targetYaw - prize.rotation.y));
        prize.rotation.y += yawErr * Math.min(1, dt * 4.5);
        prize.rotation.x = Math.sin(t * 0.42) * 0.06 + pointer.y * 0.08;
      }
    } else if (faqState === 'waiting' || faqState === 'descend' || faqState === 'grab') {
      // Resting medallion above bottom-left FAQS heading (subtle poise rotation)
      prize.position.copy(prizePos);
      prize.rotation.y = Math.sin(t * 0.7) * 0.28;
      prize.rotation.z = 0;
      prize.rotation.x = 0;
    } else {
      prize.position.copy(prizePos);
      prize.rotation.y += dt * prizeSpinVel;
      prize.rotation.z += dt * (prizeVelY * 0.07 - prizeVelX * 0.14);
      prize.rotation.z *= Math.pow(0.28, dt);
    }

    // Keep subtle crimson reflected bounce light tracking the MKAVS medallion
    redBounceLight.position.set(prize.position.x, prize.position.y + 0.12, prize.position.z + 0.9);

    // Subtle ground contact shadow only during Hero (hidden on light brushed-silver Services page!)
    const shadowFade = Math.max(0, 1 - smoothScroll * 6);
    const heightAboveFloor = Math.max(0, prize.position.y - (FLOOR_Y + PRIZE_REST_OFFSET_Y));
    const shadowScale = 0.72 + Math.min(1.1, heightAboveFloor * 0.24);
    const shadowAlpha = Math.max(0.0, 0.42 - heightAboveFloor * 0.12) * shadowFade;
    prizeShadow.position.x = prize.position.x;
    prizeShadow.scale.set(shadowScale, shadowScale, 1);
    prizeShadow.material.opacity = shadowAlpha;
    prizeShadow.visible = shadowFade > 0.02 && prize.visible;

    gantryShadow.position.x = curX;
    gantryShadow.material.opacity = (0.10 + (curDrop / 2.2) * 0.06) * shadowFade;
    gantryShadow.visible = shadowFade > 0.02;

    // 6. Light Travelling Across Polished Chrome (cursor-tracked specular sweep)
    sweepLight.position.set(
      curX * 0.8 + pointer.x * 3.4,
      1.8 - pointer.y * 1.4,
      4.9
    );

    // Update synthesized pneumatic/spring audio feedback
    audio.updateMotion(dropSpring.v, carriageX.v);

    // Gentle responsive camera parallax (centers steady during Services horizontal transition or reduced motion)
    if (reducedMotion) {
      camera.position.set(0, baseCamY, baseCamZ);
    } else {
      const camTargetX = inTransition ? 0 : pointer.x * 0.26;
      camera.position.x += (camTargetX - camera.position.x) * Math.min(1, dt * 3.8);
      camera.position.y += (baseCamY - pointer.y * 0.12 - camera.position.y) * Math.min(1, dt * 3.5);
      camera.position.z += (baseCamZ - camera.position.z) * Math.min(1, dt * 4.0);
    }
    camera.lookAt(camera.position.x * 0.18, baseLookY, 0);

    // Update subtle 3D snowfall (Hero & FAQs; disabled under reducedMotion)
    const snowOnHero = Math.max(0, 1 - smoothScroll / 0.55);
    const snowOnFaqs = Math.max(0, Math.min(1, (smoothScroll - 3.4) / 0.45));
    const snowAlpha = reducedMotion ? 0 : 0.44 * Math.max(snowOnHero, snowOnFaqs);
    snowPoints.visible = snowAlpha > 0.01;
    if (snowPoints.visible) {
      snowMat.opacity = snowAlpha;
      const posAttr = snowGeo.getAttribute('position');
      for (let i = 0; i < SNOW_COUNT; i++) {
        const m = snowMeta[i];
        let x = posAttr.getX(i) + (Math.sin(t * 0.7 + m.phase) * m.sway + pointer.x * 0.18) * dt;
        let y = posAttr.getY(i) - m.speed * dt;
        if (y < -3.9) {
          y = 4.6;
          x = (Math.random() - 0.5) * 16;
        }
        if (x > 8.5) x = -8.5;
        else if (x < -8.5) x = 8.5;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;
    }

    // Skip redundant WebGL renders while the opaque wolf preloader is still solid white
    if (preloaderBlocking) {
      return;
    }

    // Render directly with full native DPR antialiasing (zero bloom, halo, blur, or chromatic aberration!)
    renderer.render(scene, camera);
  }

  // Pre-compile all PBR/PMREM/shadow shaders and upload textures during init behind the preloader
  xCarriage.updateMatrixWorld(true);
  clawHead.updateMatrixWorld(true);
  worldClawCenter.set(0, CLAW_GRIP_LOCAL_Y, 0).applyMatrix4(clawHead.matrixWorld);
  prizePos.copy(worldClawCenter);
  prize.position.copy(prizePos);
  renderer.compile(scene, camera);
  renderer.render(scene, camera);
  clock.getDelta();

  startLoop();
  return { setSlideProgress, setFaqScrollTop };
}
