// Cena 3D do hero: um hacker encapuzado digitando em um setup de 3 monitores.
// Ao rolar a página, a câmera "entra" na tela principal do PC.
import * as THREE from 'three';
import { buildHacker } from './hacker.js';

const GREEN = 0x00ff9c;
const CYAN = 0x22d3ee;
const VIOLET = 0x8b5cf6;

export function initHero3D(container) {
    const isMobile = matchMedia('(max-width: 768px)').matches || matchMedia('(pointer: coarse)').matches;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
        console.warn('WebGL indisponível, usando fundo estático.', e);
        return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    container.classList.add('ready');

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.11);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 60);

    // ---------- Luzes ----------
    scene.add(new THREE.HemisphereLight(0x3b4a6b, 0x05070d, 0.55));
    const screenLight = new THREE.PointLight(GREEN, 6, 4, 1.6);
    screenLight.position.set(0, 1.15, 0.05);
    scene.add(screenLight);
    const rimLight = new THREE.PointLight(CYAN, 9, 7, 1.6);
    rimLight.position.set(-1.6, 2.2, 1.8);
    scene.add(rimLight);
    const fillLight = new THREE.PointLight(VIOLET, 7, 7, 1.6);
    fillLight.position.set(2.2, 1.4, 1.2);
    scene.add(fillLight);

    // ---------- Materiais ----------
    const matDark = new THREE.MeshStandardMaterial({ color: 0x0b0f17, roughness: 0.55, metalness: 0.4 });
    const matDesk = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.35, metalness: 0.6 });
    const matHoodie = new THREE.MeshStandardMaterial({ color: 0x151b26, roughness: 0.85, metalness: 0.05 });
    const matSkin = new THREE.MeshStandardMaterial({ color: 0x1c222e, roughness: 0.7 });
    const matEdge = new THREE.MeshBasicMaterial({ color: GREEN });

    // ---------- Mesa ----------
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.05, 0.85), matDesk);
    desk.position.set(0, 0.75, -0.05);
    scene.add(desk);
    const deskEdge = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.008, 0.008), matEdge);
    deskEdge.position.set(0, 0.776, 0.375);
    scene.add(deskEdge);
    [[-1.0, -0.4], [1.0, -0.4], [-1.0, 0.3], [1.0, 0.3]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.75, 0.05), matDark);
        leg.position.set(x, 0.375, z);
        scene.add(leg);
    });

    // ---------- Telas com textura de código ----------
    function makeScreen(w, h, kind) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = Math.round(512 * (h / w));
        const ctx = canvas.getContext('2d');
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        return { canvas, ctx, tex, kind, lines: [], t: 0 };
    }

    const CODE = [
        'public class Exploit implements Runnable {',
        '  @Autowired private PayloadService svc;',
        '  ssh root@10.0.0.42 -p 2222',
        '  [+] scanning ports 1-65535 ...',
        '  [+] port 443 open  https',
        '  [+] port 8080 open spring-boot',
        '  GET /api/v1/users HTTP/1.1  200 OK',
        '  SELECT * FROM projects WHERE owner=\'joao\';',
        '  docker compose up -d --build',
        '  git push origin main --force-with-lease',
        '  decrypt(aes256, key=0x7F3A9C...)',
        '  >> injecting module: java.portfolio',
        '  const skills = ["Java","Spring","React"];',
        '  mvn clean install -DskipTests',
        '  [ok] handshake complete',
        '  kubectl get pods -n prod',
        '  return ResponseEntity.ok(result);',
        '}'
    ];

    function drawMain(s, time) {
        const { ctx, canvas } = s;
        const W = canvas.width, H = canvas.height;
        ctx.fillStyle = '#020806';
        ctx.fillRect(0, 0, W, H);
        ctx.font = '15px "JetBrains Mono", monospace';
        // Linhas rolando
        s.t += 1;
        if (s.t % 4 === 0) {
            s.lines.push(CODE[Math.floor(Math.random() * CODE.length)]);
            if (s.lines.length > 15) s.lines.shift();
        }
        s.lines.forEach((l, i) => {
            const fresh = i === s.lines.length - 1;
            ctx.fillStyle = fresh ? '#eafff5' : (l.includes('[+]') || l.includes('[ok]') ? '#22d3ee' : '#00ff9c');
            ctx.globalAlpha = 0.35 + (i / s.lines.length) * 0.65;
            ctx.fillText(l, 16, 30 + i * 19);
        });
        ctx.globalAlpha = 1;
        // Barra de progresso "decrypting"
        const prog = (time * 0.09) % 1;
        ctx.strokeStyle = '#00ff9c';
        ctx.strokeRect(16, H - 44, W - 32, 16);
        ctx.fillStyle = '#00ff9c';
        ctx.fillRect(18, H - 42, (W - 36) * prog, 12);
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(`DECRYPTING ${Math.floor(prog * 100)}%`, 16, H - 52);
        // Flash de ACCESS GRANTED
        if (prog > 0.92) {
            ctx.fillStyle = 'rgba(0,255,156,0.15)';
            ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = '#00ff9c';
            ctx.font = 'bold 34px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('ACCESS GRANTED', W / 2, H / 2);
            ctx.textAlign = 'left';
        }
        // Scanlines
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);
        s.tex.needsUpdate = true;
    }

    function drawSide(s, time, hue) {
        const { ctx, canvas } = s;
        const W = canvas.width, H = canvas.height;
        ctx.fillStyle = 'rgba(2,6,10,0.25)';
        ctx.fillRect(0, 0, W, H);
        if (s.kind === 'matrix') {
            if (!s.drops) s.drops = Array.from({ length: 32 }, () => Math.random() * 30);
            ctx.font = '16px monospace';
            ctx.fillStyle = hue;
            s.drops.forEach((d, i) => {
                ctx.fillText(Math.random() > 0.5 ? '1' : '0', i * 16, d * 16);
                s.drops[i] = d * 16 > H && Math.random() > 0.95 ? 0 : d + 1;
            });
        } else {
            // gráfico de "tráfego"
            if (!s.series) s.series = [];
            s.series.push(0.5 + Math.sin(time * 2) * 0.2 + (Math.random() - 0.5) * 0.35);
            if (s.series.length > 64) s.series.shift();
            ctx.fillStyle = '#02060a';
            ctx.fillRect(0, 0, W, H);
            ctx.strokeStyle = 'rgba(34,211,238,0.15)';
            for (let y = 0; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
            ctx.strokeStyle = hue;
            ctx.lineWidth = 3;
            ctx.beginPath();
            s.series.forEach((v, i) => {
                const x = (i / 63) * W, y = H - v * H;
                i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
            });
            ctx.stroke();
            ctx.font = 'bold 18px "JetBrains Mono", monospace';
            ctx.fillStyle = hue;
            ctx.fillText('NET TRAFFIC  ▲ ' + Math.floor(800 + Math.random() * 200) + ' kb/s', 16, 30);
        }
        s.tex.needsUpdate = true;
    }

    function addMonitor(w, h, pos, rotY, screen) {
        const g = new THREE.Group();
        const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, h + 0.04, 0.03), matDark);
        g.add(frame);
        const display = new THREE.Mesh(
            new THREE.PlaneGeometry(w, h),
            new THREE.MeshBasicMaterial({ map: screen.tex, toneMapped: false })
        );
        display.position.z = 0.016;
        g.add(display);
        const glow = new THREE.Mesh(
            new THREE.PlaneGeometry(w * 1.35, h * 1.5),
            new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        glow.position.z = -0.02;
        g.add(glow);
        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.04), matDark);
        stand.position.set(0, -h / 2 - 0.1, -0.03);
        g.add(stand);
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.015, 0.14), matDark);
        base.position.set(0, -h / 2 - 0.205, -0.03);
        g.add(base);
        g.position.copy(pos);
        g.rotation.y = rotY;
        scene.add(g);
        return { group: g, display, glow };
    }

    const mainScreen = makeScreen(1.0, 0.58, 'code');
    for (let i = 0; i < 12; i++) mainScreen.lines.push(CODE[i % CODE.length]);
    const leftScreen = makeScreen(0.62, 0.4, 'matrix');
    const rightScreen = makeScreen(0.62, 0.4, 'chart');
    const mainMon = addMonitor(1.0, 0.58, new THREE.Vector3(0, 1.2, -0.3), 0, mainScreen);
    addMonitor(0.62, 0.4, new THREE.Vector3(-0.85, 1.12, -0.12), 0.55, leftScreen);
    addMonitor(0.62, 0.4, new THREE.Vector3(0.85, 1.12, -0.12), -0.55, rightScreen);

    // ---------- Teclado com teclas que acendem ----------
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.02, 0.17), matDark);
    kb.position.set(0, 0.785, 0.12);
    scene.add(kb);
    const KEY_COLS = 14, KEY_ROWS = 4;
    const keyGeo = new THREE.BoxGeometry(0.03, 0.01, 0.03);
    const keyMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const keys = new THREE.InstancedMesh(keyGeo, keyMat, KEY_COLS * KEY_ROWS);
    const keyHeat = new Float32Array(KEY_COLS * KEY_ROWS);
    const m4 = new THREE.Matrix4();
    const keyColorBase = new THREE.Color(0x0d3b2a);
    const keyColorHot = new THREE.Color(GREEN);
    const tmpColor = new THREE.Color();
    for (let r = 0; r < KEY_ROWS; r++) {
        for (let c = 0; c < KEY_COLS; c++) {
            const i = r * KEY_COLS + c;
            m4.makeTranslation(-0.235 + c * 0.0362, 0.8, 0.063 + r * 0.038);
            keys.setMatrixAt(i, m4);
            keys.setColorAt(i, keyColorBase);
        }
    }
    scene.add(keys);

    // Caneca de café (detalhe)
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.1, 20), new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.4 }));
    mug.position.set(0.55, 0.825, 0.2);
    scene.add(mug);

    // ---------- Cadeira gamer ----------
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.48), matDark);
    seat.position.set(0, 0.5, 0.86);
    scene.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, 0.07), matDark);
    back.position.set(0, 0.82, 1.13);
    back.rotation.x = -0.14;
    scene.add(back);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 10), matDark);
    pole.position.set(0, 0.25, 0.86);
    scene.add(pole);
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.28), matDark);
        leg.position.set(Math.sin(a) * 0.14, 0.03, 0.86 + Math.cos(a) * 0.14);
        leg.rotation.y = a;
        scene.add(leg);
    }

    // ---------- Hacker ----------
    const hacker = buildHacker();
    scene.add(hacker.group);

    // ---------- Chão: grid neon ----------
    const grid = new THREE.GridHelper(40, 80, GREEN, 0x0f3d2c);
    grid.material.transparent = true;
    grid.material.opacity = 0.35;
    scene.add(grid);

    // ---------- Partículas (bits flutuando) ----------
    const P = isMobile ? 260 : 700;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(P * 3);
    const pCol = new Float32Array(P * 3);
    const pSpeed = new Float32Array(P);
    const cA = new THREE.Color(GREEN), cB = new THREE.Color(CYAN), cC = new THREE.Color(VIOLET);
    for (let i = 0; i < P; i++) {
        const r = 1.2 + Math.random() * 6;
        const a = Math.random() * Math.PI * 2;
        pPos[i * 3] = Math.cos(a) * r;
        pPos[i * 3 + 1] = Math.random() * 5;
        pPos[i * 3 + 2] = Math.sin(a) * r - 1;
        const c = [cA, cA, cB, cC][i % 4];
        pCol.set([c.r, c.g, c.b], i * 3);
        pSpeed[i] = 0.08 + Math.random() * 0.25;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    const pMat = new THREE.PointsMaterial({
        size: 0.035, vertexColors: true, transparent: true, opacity: 0.85,
        blending: THREE.AdditiveBlending, depthWrite: false, map: dotTexture()
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    function dotTexture() {
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const g = c.getContext('2d');
        const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.3, 'rgba(255,255,255,0.6)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(c);
    }

    // ---------- Símbolos de código flutuando ----------
    const glyphs = ['</>', '{ }', '0x1F', '#!', 'λ', '&&', '=>', 'sudo', '[ ]', '01'];
    const sprites = glyphs.map((g, i) => {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 128;
        const x = c.getContext('2d');
        x.font = 'bold 64px "JetBrains Mono", monospace';
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.shadowColor = i % 3 === 0 ? '#22d3ee' : '#00ff9c';
        x.shadowBlur = 18;
        x.fillStyle = i % 3 === 0 ? '#22d3ee' : (i % 3 === 1 ? '#00ff9c' : '#a78bfa');
        x.fillText(g, 128, 64);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
        const a = (i / glyphs.length) * Math.PI * 2;
        const r = 1.6 + (i % 3) * 0.5;
        s.userData = { a, r, y: 1.0 + (i % 4) * 0.45, sp: 0.08 + (i % 5) * 0.03 };
        s.scale.set(0.4, 0.2, 1);
        scene.add(s);
        return s;
    });

    // ---------- Caminho da câmera ("entrando no PC") ----------
    const camPath = new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.25, 1.45, 1.15),
        new THREE.Vector3(1.25, 1.33, 0.7),
        new THREE.Vector3(0.35, 1.22, 0.3),
        new THREE.Vector3(0, 1.2, -0.02)
    ]);
    const lookStart = new THREE.Vector3(-0.15, 1.0, 0.3);
    const lookEnd = new THREE.Vector3(0, 1.2, -0.3);
    const introFrom = new THREE.Vector3(4.5, 3.4, 6.5);

    // ---------- Estado ----------
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollP = 0, smoothP = 0;
    let running = false, visible = true, rafId = 0;
    let width = 0, height = 0;
    const clock = new THREE.Clock();
    const introDuration = reduceMotion ? 0 : 2.6;

    function resize() {
        const w = container.clientWidth, h = container.clientHeight;
        if (!w || !h) return;
        // Ignora variações pequenas de altura (barra de endereço do celular) para não "pular"
        if (w === width && Math.abs(h - height) < 120 && height) return;
        width = w; height = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = camera.aspect < 0.8 ? 74 : camera.aspect < 1.2 ? 55 : 40;
        camera.updateProjectionMatrix();
    }

    function applyViewOffset(p) {
        // Desktop: cena à direita do texto. Mobile: cena na parte de cima.
        const k = 1 - Math.min(1, p * 1.6);
        if (camera.aspect >= 1.1) {
            camera.setViewOffset(width, height, -width * 0.2 * k, 0, width, height);
        } else {
            camera.setViewOffset(width, height, width * 0.04 * k, height * 0.22 * k, width, height);
        }
    }

    window.addEventListener('pointermove', e => {
        mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    function readScroll() {
        const h = container.clientHeight || window.innerHeight;
        scrollP = Math.max(0, Math.min(1, window.scrollY / (h * 0.85)));
    }
    window.addEventListener('scroll', readScroll, { passive: true });
    readScroll();

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const camPos = new THREE.Vector3();
    const lookAt = new THREE.Vector3();
    let lastScreen = 0;

    function frame() {
        rafId = requestAnimationFrame(frame);
        const dt = Math.min(clock.getDelta(), 0.05);
        const time = clock.elapsedTime;

        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        smoothP += (scrollP - smoothP) * (reduceMotion ? 1 : 0.12);
        const p = smoothP;

        // Telas (~16 fps é suficiente e economiza bateria)
        if (time - lastScreen > 0.06) {
            lastScreen = time;
            drawMain(mainScreen, time);
            drawSide(leftScreen, time, '#00ff9c');
            drawSide(rightScreen, time, '#22d3ee');
        }

        // Digitação: mãos sobem/descem, teclas acendem
        if (!reduceMotion) {
            if (Math.random() < 0.55) keyHeat[Math.floor(Math.random() * keyHeat.length)] = 1;
            for (let i = 0; i < keyHeat.length; i++) {
                keyHeat[i] = Math.max(0, keyHeat[i] - dt * 4);
                keys.setColorAt(i, tmpColor.copy(keyColorBase).lerp(keyColorHot, keyHeat[i]));
            }
            keys.instanceColor.needsUpdate = true;
        }

        hacker.update(time, !reduceMotion);

        // Partículas sobem
        const arr = pGeo.attributes.position.array;
        for (let i = 0; i < P; i++) {
            arr[i * 3 + 1] += pSpeed[i] * dt;
            if (arr[i * 3 + 1] > 5) arr[i * 3 + 1] = 0;
        }
        pGeo.attributes.position.needsUpdate = true;
        particles.rotation.y = time * 0.03;

        sprites.forEach(s => {
            const u = s.userData;
            const a = u.a + time * u.sp;
            s.position.set(Math.cos(a) * u.r, u.y + Math.sin(time + u.a) * 0.12, Math.sin(a) * u.r - 0.4);
            s.material.opacity = 0.75 * (1 - p);
        });

        // Luz da tela pulsa
        screenLight.intensity = 5 + Math.sin(time * 9) * 0.6 + p * 8;
        mainMon.glow.material.opacity = 0.06 + p * 0.25;

        // Câmera: intro -> órbita leve com mouse -> mergulho na tela com scroll
        const intro = introDuration ? Math.min(1, time / introDuration) : 1;
        const ease = 1 - Math.pow(1 - intro, 3);
        camPath.getPoint(Math.min(1, p * 1.05), camPos);
        camPos.lerpVectors(introFrom, camPos, ease);
        const par = 1 - p;
        camPos.x += mouse.x * 0.35 * par;
        camPos.y += -mouse.y * 0.18 * par;
        lookAt.lerpVectors(lookStart, lookEnd, Math.min(1, p * 1.4));
        camera.position.copy(camPos);
        camera.lookAt(lookAt);
        applyViewOffset(p);

        renderer.render(scene, camera);
    }

    function start() {
        if (running) return;
        running = true;
        clock.getDelta();
        frame();
    }
    function stop() {
        running = false;
        cancelAnimationFrame(rafId);
    }

    // Só renderiza quando o hero está visível e a aba está ativa
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        visible && !document.hidden ? start() : stop();
    }, { threshold: 0 }).observe(container);
    document.addEventListener('visibilitychange', () => {
        document.hidden ? stop() : visible && start();
    });

    start();
    return { start, stop };
}
