const viewport = document.getElementById("core-viewport");

if (viewport) {
  let library;
  function loadThree() {
    if (location.protocol !== "file:")
      return import("../vendor/three/three.module.min.js");
    if (!library) {
      library = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "assets/vendor/three/three.classic.min.js";
        script.onload = () => resolve(window.AdroitThree);
        script.onerror = reject;
        document.head.append(script);
      });
    }
    return library;
  }
  async function mount(activate = false) {
    try {
      const THREE = await loadThree();
      return initialize(viewport, THREE, activate);
    } catch {
      return false;
    }
  }
  if (matchMedia("(max-width: 767px), (pointer: coarse)").matches) {
    // Download the 3D engine on request on touch and narrow screens.
    const launch = document.createElement("button");
    launch.className = "core-launch";
    launch.type = "button";
    launch.textContent = "Explore in 3D";
    viewport.append(launch);
    launch.addEventListener(
      "click",
      async () => {
        launch.disabled = true;
        launch.textContent = "Loading 3D…";
        if (await mount(true)) {
          launch.remove();
        } else {
          launch.textContent = "3D unavailable";
          launch.title = "This browser is displaying the artwork version.";
        }
      },
      { once: true },
    );
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          mount();
        }
      },
      { rootMargin: "100px" },
    );
    observer.observe(viewport);
  } else {
    mount();
  }
}

function initialize(host, THREE, activate) {
  const canvas = document.createElement("canvas");
  const isSmall = matchMedia("(max-width: 767px)").matches;
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: !isSmall,
    powerPreference: "low-power",
  });
  if (!context) return false;

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, isSmall ? 1.25 : 1.6));
  canvas.className = "core-scene";
  canvas.setAttribute("aria-hidden", "true");
  host.append(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.z = 8;
  const assembly = new THREE.Group();
  scene.add(assembly);

  // A studio reflection model gives the ribbon an image-like finish without
  // shipping a reflection map or sampling a high-resolution texture every frame.
  const finish = new THREE.ShaderMaterial({
    uniforms: { phase: { value: 0 } },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec2 vUv;
      uniform float phase;
      void main() {
        vUv = uv;
        float rib = sin(uv.y * 6.283185 * 32.);
        float pulse = sin(uv.x * 12.56637 + phase);
        vec3 p = position + normal * (.009 * rib + .012 * pulse);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vView = normalize(-mv.xyz);
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec2 vUv;
      uniform float phase;
      void main(){
        vec3 n = normalize(vNormal);
        vec3 r = reflect(-normalize(vView), n);
        float fresnel = pow(1. - max(dot(n, normalize(vView)), 0.), 2.);
        float plate = pow(max(0., dot(r, normalize(vec3(-.62,.66,.43)))), 3.);
        float lamp = exp(-pow((r.y - .52 - r.x * .28) * 7.5, 2.));
        float lower = exp(-pow((r.x + .57 + r.y * .25) * 5., 2.));
        float rim = exp(-pow((r.y + .72 - r.x * .20) * 9., 2.));
        float hemi = smoothstep(-.85,.9,n.y);
        float groove = vUv.y * 32. + .28 * sin(vUv.x * 6.283185 + phase);
        float width = max(fwidth(groove), .018);
        float dist = abs(fract(groove + .5)-.5);
        float seam = 1. - smoothstep(.015, .055 + width, dist);
        float brush = .98 + .02 * cos(6.283185 * groove * 5.);
        vec3 steel = vec3(.085,.092,.071) + hemi * .075;
        steel += plate * vec3(.58,.59,.54) + lamp * vec3(.63,.63,.56);
        steel += lower * vec3(.16,.36,.02) + rim * vec3(.53,.69,.08);
        steel = mix(steel, vec3(.12,.39,.02), .20 * (1. - hemi));
        steel += fresnel * vec3(.19,.24,.10);
        vec3 line = mix(vec3(.12,.20,.018),vec3(.77,.98,.09), max(hemi,fresnel));
        gl_FragColor = vec4(mix(steel * brush, line, seam * .84), 1.);
      }`,
  });
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(
      1.08,
      0.38,
      isSmall ? 164 : 240,
      isSmall ? 32 : 56,
      2,
      3,
    ),
    finish,
  );
  knot.rotation.set(0.16, -0.31, 0.8);
  knot.visible = false;
  assembly.add(knot);

  const orbits = new THREE.Group();
  assembly.add(orbits);
  const travelers = [];
  const paths = [
    { rx: 2.04, ry: 1.55, tilt: 1.1, angle: -0.5, offset: 0, tint: 0xaad53a },
    {
      rx: 1.91,
      ry: 1.76,
      tilt: 0.92,
      angle: 0.76,
      offset: 1.5,
      tint: 0xb59d62,
    },
    { rx: 1.86, ry: 1.86, tilt: 0.3, angle: 0.23, offset: 3.2, tint: 0x9fcfaa },
  ];
  const dotGeometry = new THREE.OctahedronGeometry(0.022, 0);
  paths.forEach((path, index) => {
    const plane = new THREE.Group();
    plane.rotation.set(path.tilt, 0.11 + index * 0.07, path.angle, "ZXY");
    orbits.add(plane);
    const points = Array.from({ length: 151 }, (_, i) => {
      const t = path.offset + (i / 150) * Math.PI * (index === 2 ? 1.43 : 1.82);
      return new THREE.Vector3(path.rx * Math.cos(t), path.ry * Math.sin(t), 0);
    });
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({
        color: path.tint,
        transparent: true,
        opacity: index === 2 ? 0.16 : 0.27,
        depthWrite: false,
      }),
    );
    plane.add(line);
    const bead = new THREE.Mesh(
      dotGeometry,
      new THREE.MeshBasicMaterial({ color: index === 1 ? 0xd3b47d : 0xb9db6d }),
    );
    plane.add(bead);
    travelers.push({ path, bead });
  });

  const controls = document.createElement("div");
  controls.className = "core-controls";
  const turn = document.createElement("button");
  turn.type = "button";
  turn.className = "core-turn";
  turn.setAttribute("aria-label", "Rotate the 3D sculpture");
  turn.innerHTML =
    '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M16.9 8a7 7 0 1 0-.1 4M17 3v5h-5"/></svg>';
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.setAttribute("aria-pressed", "false");
  toggle.innerHTML =
    '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m10 1.5 7.5 4.2v8.6L10 18.5l-7.5-4.2V5.7zM2.7 5.8l7.3 4.4 7.3-4.4M10 10.2v8"/></svg><span>Explore in 3D</span>';
  controls.append(turn, toggle);
  host.append(controls);
  turn.hidden = true;
  const style = document.createElement("style");
  style.textContent = `
    #core-viewport .core-scene{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;transition:background-color .3s}
    #core-viewport.core-interactive{touch-action:pan-y}
    #core-viewport.core-interactive .core-scene{background:#080908;cursor:grab;pointer-events:auto}
    #core-viewport.core-interactive:active .core-scene{cursor:grabbing}
    #core-viewport .core-controls{position:absolute;z-index:4;inset:8px 8px auto auto;display:flex;gap:.3rem;pointer-events:auto}
    #core-viewport[data-study]:not([data-study="core"]) :is(.core-controls,.core-scene){display:none}
    #core-viewport .core-controls button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:.48rem;min-height:44px;padding:.55rem .9rem;color:#e3e6d8;border:1px solid #59604d;border-radius:100px;background:#10130e;font:500 .76rem/1.1 system-ui,sans-serif;letter-spacing:.015em;cursor:pointer;white-space:nowrap}
    #core-viewport .core-controls button:hover,#core-viewport .core-controls button:focus-visible{border-color:#c5ff38;color:#c5ff38}
    #core-viewport .core-controls button:focus-visible{outline:2px solid #c5ff38;outline-offset:2px}
    #core-viewport .core-controls .core-turn{width:44px;padding:0}
    #core-viewport .core-controls [hidden]{display:none}
    @media(prefers-reduced-motion:reduce){#core-viewport .core-scene{transition:none}}
  `;
  document.head.append(style);

  let frame = 0,
    last = 0,
    time = 0;
  let visible = true,
    lost = false,
    active = false;
  let coreSelected = !host.dataset.study || host.dataset.study === "core";
  const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = document.documentElement.classList.contains("motion-paused");
  let yaw = 0,
    pitch = 0,
    tiltX = 0,
    tiltY = 0,
    scrollTurn = 0;
  const current = { x: 0, y: 0 };
  function invalidate() {
    if (!frame && coreSelected && visible && !document.hidden && !lost)
      frame = requestAnimationFrame(draw);
  }
  function draw(timestamp) {
    frame = 0;
    if (!coreSelected || !visible || document.hidden || lost) {
      last = 0;
      return;
    }
    const dt = last ? Math.min((timestamp - last) / 1000, 0.05) : 1 / 60;
    last = timestamp;
    if (!paused) time += dt;
    const blend = paused ? 1 : 1 - Math.exp(-dt * 9);
    current.x += (pitch + tiltY - current.x) * blend;
    current.y += (yaw + tiltX - current.y) * blend;
    assembly.rotation.set(
      current.x + 0.025 * Math.sin(time * 0.29),
      current.y + scrollTurn + time * 0.22,
      Math.sin(time * 0.19) * 0.035,
    );
    orbits.rotation.y = 0.16 * Math.sin(time * 0.19);
    knot.rotation.y = -0.31 + 0.15 * Math.sin(time * 0.23);
    finish.uniforms.phase.value = time * 0.14;
    travelers.forEach(({ path, bead }, i) => {
      const t = path.offset + time * (0.18 + i * 0.019);
      bead.position.set(path.rx * Math.cos(t), path.ry * Math.sin(t), 0);
    });
    renderer.render(scene, camera);
    if (!paused) invalidate();
  }
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.position.z = 8.2 / Math.min(1, camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    invalidate();
  }
  function setMode(enabled) {
    active = enabled;
    knot.visible = enabled;
    host.classList.toggle("core-interactive", enabled);
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.querySelector("span").textContent = enabled
      ? "View artwork"
      : "Explore in 3D";
    turn.hidden = !enabled;
    if (enabled) {
      if (!host.hasAttribute("tabindex")) host.tabIndex = 0;
      host.setAttribute(
        "aria-label",
        "Interactive intelligence sculpture. Drag or use arrow keys to rotate.",
      );
    } else {
      host.removeAttribute("tabindex");
      host.removeAttribute("aria-label");
    }
    invalidate();
  }
  toggle.addEventListener("click", () => setMode(!active));
  host.addEventListener("studychange", () => {
    coreSelected = host.dataset.study === "core";
    last = 0;
    invalidate();
  });
  turn.addEventListener("click", () => {
    yaw += Math.PI / 5;
    invalidate();
  });
  let start = null;
  host.addEventListener("pointerdown", (event) => {
    if (!active || event.target.closest("button") || event.button !== 0) return;
    start = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      yaw,
      pitch,
    };
    host.setPointerCapture(event.pointerId);
  });
  host.addEventListener("pointermove", (event) => {
    if (start && start.id === event.pointerId) {
      yaw = start.yaw + (event.clientX - start.x) * 0.011;
      pitch = THREE.MathUtils.clamp(
        start.pitch + (event.clientY - start.y) * 0.009,
        -1.28,
        1.28,
      );
    } else if (!paused && event.pointerType === "mouse") {
      const box = host.getBoundingClientRect();
      tiltX = ((event.clientX - box.left) / box.width - 0.5) * 0.32;
      tiltY = ((event.clientY - box.top) / box.height - 0.5) * 0.24;
    }
    invalidate();
  });
  host.addEventListener("lostpointercapture", () => {
    start = null;
  });
  host.addEventListener("pointerleave", () => {
    tiltX = tiltY = 0;
    invalidate();
  });
  host.addEventListener("keydown", (event) => {
    if (!active) return;
    const delta = {
      ArrowLeft: [-0.25, 0],
      ArrowRight: [0.25, 0],
      ArrowUp: [0, -0.25],
      ArrowDown: [0, 0.25],
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    yaw += delta[0];
    pitch = THREE.MathUtils.clamp(pitch + delta[1], -1.28, 1.28);
    invalidate();
  });
  document.addEventListener("motionchange", (event) => {
    paused = Boolean(event.detail);
    if (paused) {
      tiltX = tiltY = 0;
    }
    invalidate();
  });
  motionQuery.addEventListener("change", () => {
    paused = document.documentElement.classList.contains("motion-paused");
    invalidate();
  });
  window.addEventListener(
    "scroll",
    () => {
      if (!visible || paused) return;
      scrollTurn =
        Math.min(1, window.scrollY / Math.max(1, window.innerHeight)) * 0.32;
      invalidate();
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", () => {
    last = 0;
    invalidate();
  });
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    invalidate();
  });
  visibility.observe(host);
  new ResizeObserver(resize).observe(host);
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    lost = true;
    if (controls.contains(document.activeElement)) {
      const next = host.closest("section")?.querySelector("a[href]");
      next?.focus({ preventScroll: true });
    }
    setMode(false);
    controls.hidden = true;
    controls.style.display = "none";
    canvas.style.visibility = "hidden";
  });
  canvas.addEventListener("webglcontextrestored", () => {
    lost = false;
    controls.hidden = false;
    controls.style.display = "";
    canvas.style.visibility = "";
    last = 0;
    resize();
  });
  resize();
  if ((activate || !paused) && coreSelected) {
    setMode(true);
    if (activate) toggle.focus({ preventScroll: true });
  }
  return true;
}
