import * as T from "three";
import { makeSpider } from "./spider";
export function createScene(el: HTMLElement, small: boolean) {
  const section = el.parentElement!,
    renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  const canvas = renderer.domElement;
  canvas.className =
    "pointer-events-none fixed inset-0 -z-1 size-full group-[.dragging]:z-5";
  canvas.setAttribute("aria-hidden", "true");
  const grip = document.createElement("div");
  grip.className =
    "fixed top-0 left-0 z-2 size-(--hit) transform-(--position) cursor-grab touch-none select-none will-change-transform active:cursor-grabbing group-[.dragging]:z-6";
  grip.title = "Drag the spider";
  document.body.append(canvas, grip);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 4000);
  camera.position.z = 1600;
  const key = new T.DirectionalLight(0xffffff, 3),
    rim = new T.DirectionalLight(0xffffff, 3);
  key.position.set(-6, 4, 5);
  rim.position.set(6, -1, 1);
  const spider = makeSpider();
  scene.add(key, rim, spider.root, new T.AmbientLight(0xffffff, 0.93));
  const coarse = matchMedia("(pointer:coarse)").matches;
  const n = coarse ? 85 : 138,
    steps = 115;
  const points = new Float32Array(n * steps * 3),
    index: number[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 1; j < steps; j++)
      index.push(i * steps + j - 1, i * steps + j);
  const geo = new T.BufferGeometry(),
    pos = new T.BufferAttribute(points, 3).setUsage(T.DynamicDrawUsage);
  geo.setAttribute("position", pos);
  geo.setIndex(index);
  const silk = new T.LineSegments(
    geo,
    new T.LineBasicMaterial({
      color: 0xff3827,
      transparent: true,
      opacity: 0.67,
      depthWrite: false,
    }),
  );
  silk.frustumCulled = false;
  scene.add(silk);
  const threadGeometry = new T.BufferGeometry();
  const threadPos = new T.BufferAttribute(new Float32Array(3 * 33), 3);
  threadGeometry.setAttribute("position", threadPos);
  const thread = new T.Line(
    threadGeometry,
    new T.LineBasicMaterial({
      color: 0xfcb5a9,
      transparent: true,
      opacity: 0.76,
    }),
  );
  thread.frustumCulled = false;
  scene.add(thread);
  const location = new T.Vector2(),
    rest = new T.Vector2(),
    velocity = new T.Vector2(),
    offset = new T.Vector2();
  let pointer: number | null = null,
    started = false,
    previousX = 0,
    previousY = 0,
    previousTime = 0;
  const target = new T.Vector2(),
    mouse = new T.Vector2();
  let width = 0,
    height = 0,
    frame = 0,
    last = 0,
    time = 0,
    visible = true,
    held = false,
    speed = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function draw() {
    const mobile = width <= 700;
    const heroHeight = Math.min(height, section.offsetHeight);
    const scroll = T.MathUtils.clamp(window.scrollY / heroHeight, 0, 1);
    const ax = width * (mobile ? (small ? 0.32 : 0.08) : 0.25);
    const ay = height / 2 - heroHeight * (mobile && !small ? 0.24 : 0.48);
    const unit = Math.min(
      width * (mobile ? 0.82 : 0.48),
      heroHeight * (mobile && !small ? 0.48 : 1.3),
    );
    const mx = mouse.x,
      my = mouse.y,
      tilt = Math.sin(time * 0.53) * 0.085 + mx * 0.45;
    const x = ax + unit * (0.19 * mx + 0.026 * Math.sin(time * 0.76));
    const y = ay + unit * (0.21 * my + 0.033 * Math.cos(time * 0.94));
    rest.set(
      T.MathUtils.lerp(x, width * 0.475, scroll),
      T.MathUtils.lerp(y, height * 0.36, scroll),
    );
    if (!started || (reduce.matches && !held)) {
      location.copy(rest);
      started = true;
    }
    const scale = unit * (small ? 0.00052 : 0.00075) * (1 - scroll * 0.45);
    const hit = Math.max(50, scale * 160);
    spider.root.position.set(location.x, location.y, 90);
    spider.root.scale.setScalar(scale);
    spider.pose(time, mx, my, speed);
    const anchorX = ax + width * 0.04;
    const angle = Math.atan2(
      location.x - anchorX,
      Math.max(15, height / 2 - location.y),
    );
    spider.root.rotation.z = angle + 0.12 * mx + 0.035 * Math.sin(time * 1.6);
    const attachX = location.x - Math.sin(angle) * scale * 52;
    const attachY = location.y + Math.cos(angle) * scale * 52;
    for (let i = 0; i <= 32; i++) {
      const f = i / 32;
      threadPos.setXYZ(
        i,
        T.MathUtils.lerp(anchorX, attachX, f) -
          Math.sin(f * Math.PI) * velocity.x * 0.026,
        T.MathUtils.lerp(height / 2 + 5, attachY, f),
        30,
      );
    }
    threadPos.needsUpdate = true;
    grip.style.setProperty("--hit", hit + "px");
    grip.style.setProperty(
      "--position",
      "translate3d(" +
        (width / 2 + location.x - hit / 2) +
        "px," +
        (height / 2 - location.y - hit / 2) +
        "px,0)",
    );
    silk.material.opacity = 0.67 * (1 - scroll) ** 3 * (held ? 0.25 : 1);
    silk.visible = silk.material.opacity > 0.008;
    // A ruled surface twists through the suspension point. Every strand has
    // separate anchors, so the folds open and close under the pointer.
    if (silk.visible)
      for (let i = 0; i < n; i++) {
        const f = i / (n - 1) - 0.5,
          phase = f * 4.7 + tilt * 2.2;
        const spread = Math.sin(phase),
          curl = Math.cos(phase);
        for (let j = 0; j < steps; j++) {
          const u = (2 * j) / (steps - 1) - 1;
          const bend = Math.sin(u * 3.6 + time * 0.54 + f * 3) * 0.064;
          let X =
            x +
            unit *
              (u * (0.43 + tilt) +
                u * u * (0.37 * spread - 0.17) +
                u * (f * 0.35 + bend) +
                Math.sin(u * 4.6) * (0.18 * curl + 0.14) +
                f * 0.032);
          let Y =
            y +
            unit *
              (u * (1.22 + 0.24 * curl) +
                Math.sin(u * 4.4) * (0.17 * spread - 0.16) +
                f * 0.023);
          const dx = mx * width - X,
            dy = my * height - Y;
          const pull =
            (held ? 0.99 : 0.48) /
            (1 + (dx * dx + dy * dy) / (unit * unit * 0.055));
          const cling = Math.exp(-u * u * 25) * (1 - scroll);
          X += dx * pull + (location.x - x) * cling * 0.48;
          Y += dy * pull + (location.y - y) * cling * 0.48;
          if (mobile && !small && Y < y) Y = y + (Y - y) * 0.64;
          pos.setXYZ(i * steps + j, X, Y, unit * 0.1 * (u * curl - 1));
        }
      }
    pos.needsUpdate = true;
    renderer.render(scene, camera);
  }
  function schedule() {
    if (!frame && visible && !document.hidden && !reduce.matches)
      frame = requestAnimationFrame(tick);
  }
  function tick(now: number) {
    frame = 0;
    if (!visible || document.hidden || reduce.matches) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    if (dt < (coarse ? 1 / 32 : 1 / 65)) {
      schedule();
      return;
    }
    last = now;
    time += dt;
    speed += (Math.min(1, mouse.distanceTo(target) * 6) - speed) * 0.12;
    mouse.lerp(target, 1 - Math.exp(-dt * 6));
    if (!held) {
      velocity.x += (rest.x - location.x) * dt * 72;
      velocity.y += (rest.y - location.y) * dt * 72;
      velocity.multiplyScalar(Math.exp(-dt * 7.4));
      location.addScaledVector(velocity, dt);
      clamp();
    }
    draw();
    schedule();
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    started = false;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.35 : 1.8));
    renderer.setSize(width, height, false);
    Object.assign(camera, {
      left: -width / 2,
      right: width / 2,
      top: height / 2,
      bottom: -height / 2,
    });
    camera.updateProjectionMatrix();
    draw();
  }
  function clamp() {
    location.x = T.MathUtils.clamp(location.x, 18 - width / 2, width / 2 - 18);
    location.y = T.MathUtils.clamp(
      location.y,
      18 - height / 2,
      height / 2 - 18,
    );
  }
  function move(e: PointerEvent) {
    if (pointer !== null && e.pointerId !== pointer) return;
    target.set(e.clientX / width - 0.5, 0.5 - e.clientY / height);
    if (!held) return;
    const dt = Math.max(0.016, (e.timeStamp - previousTime) / 1000);
    velocity
      .set((e.clientX - previousX) / dt, (previousY - e.clientY) / dt)
      .clampLength(0, 1100);
    previousX = e.clientX;
    previousY = e.clientY;
    previousTime = e.timeStamp;
    location.set(
      e.clientX - width / 2 + offset.x,
      height / 2 - e.clientY + offset.y,
    );
    clamp();
    if (reduce.matches) draw();
  }
  function down(e: PointerEvent) {
    if (held || !e.isPrimary || e.button !== 0) return;
    e.preventDefault();
    pointer = e.pointerId;
    held = true;
    grip.setPointerCapture(pointer);
    document.body.classList.add("dragging");
    offset.set(
      location.x - e.clientX + width / 2,
      location.y + e.clientY - height / 2,
    );
    previousX = e.clientX;
    previousY = e.clientY;
    previousTime = e.timeStamp;
    velocity.set(0, 0);
  }
  function release(e?: PointerEvent) {
    if (!held || (e && e.pointerId !== pointer)) return;
    held = false;
    if (pointer !== null && grip.hasPointerCapture(pointer))
      grip.releasePointerCapture(pointer);
    pointer = null;
    document.body.classList.remove("dragging");
    if (!e || e.timeStamp - previousTime > 90) velocity.set(0, 0);
    if (reduce.matches) draw();
  }
  const reset = () => {
    release();
    target.set(0, 0);
  };
  const scroll = () => {
    if (reduce.matches) draw();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const events = new AbortController();
  const opt = { signal: events.signal };
  window.addEventListener("pointermove", move, opt);
  grip.addEventListener("pointerdown", down, opt);
  grip.addEventListener("lostpointercapture", release, opt);
  window.addEventListener("pointerup", release, opt);
  window.addEventListener("pointercancel", release, opt);
  window.addEventListener("blur", reset, opt);
  window.addEventListener("scroll", scroll, { ...opt, passive: true });
  document.addEventListener("visibilitychange", schedule, opt);
  reduce.addEventListener("change", schedule, opt);
  resize();
  schedule();
  return () => {
    cancelAnimationFrame(frame);
    events.abort();
    ro.disconnect();
    grip.remove();
    document.body.classList.remove("dragging");
    threadGeometry.dispose();
    thread.material.dispose();
    scene.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.LineSegments) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}
