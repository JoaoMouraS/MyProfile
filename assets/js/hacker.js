// Personagem procedural: hacker de moletom com capuz, sentado e digitando.
// Ele olha para -Z (para o monitor). Coordenadas em metros.
import * as THREE from 'three';

const GREEN = 0x00ff9c;

export function buildHacker() {
    const group = new THREE.Group();

    const matHoodie = new THREE.MeshStandardMaterial({ color: 0x232b3a, roughness: 0.92, metalness: 0.02 });
    const matHoodInner = new THREE.MeshStandardMaterial({ color: 0x0b0e14, roughness: 1, side: THREE.BackSide });
    const matPants = new THREE.MeshStandardMaterial({ color: 0x141922, roughness: 0.9 });
    const matSkin = new THREE.MeshStandardMaterial({ color: 0x6b5446, roughness: 0.75 });
    const matShoe = new THREE.MeshStandardMaterial({ color: 0x0d1016, roughness: 0.5 });
    const matSole = new THREE.MeshBasicMaterial({ color: GREEN });
    const matString = new THREE.MeshStandardMaterial({ color: 0xc9d1d9, roughness: 0.6 });

    // Cilindro afunilado entre dois pontos (membros) + esferas nas juntas
    function segment(a, b, rA, rB, mat, parent = group) {
        const dir = new THREE.Vector3().subVectors(b, a);
        const len = dir.length();
        const m = new THREE.Mesh(new THREE.CylinderGeometry(rB, rA, len, 14, 1), mat);
        m.position.copy(a).addScaledVector(dir, 0.5);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        parent.add(m);
        return m;
    }
    function joint(p, r, mat, parent = group) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
        s.position.copy(p);
        parent.add(s);
        return s;
    }

    // ---------- Pernas (sentado) ----------
    [-1, 1].forEach(side => {
        const hip = new THREE.Vector3(side * 0.095, 0.6, 0.84);
        const knee = new THREE.Vector3(side * 0.12, 0.6, 0.42);
        const ankle = new THREE.Vector3(side * 0.13, 0.11, 0.38);
        joint(hip, 0.085, matPants);
        segment(hip, knee, 0.085, 0.065, matPants);
        joint(knee, 0.066, matPants);
        segment(knee, ankle, 0.062, 0.048, matPants);
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.22), matShoe);
        shoe.position.set(ankle.x, 0.045, ankle.z - 0.05);
        group.add(shoe);
        const sole = new THREE.Mesh(new THREE.BoxGeometry(0.102, 0.012, 0.222), matSole);
        sole.position.set(ankle.x, 0.012, ankle.z - 0.05);
        group.add(sole);
    });

    // ---------- Tronco (inclinado para a tela) ----------
    const upper = new THREE.Group();
    upper.position.set(0, 0.6, 0.85);
    upper.rotation.x = -0.28;
    group.add(upper);

    const torsoProfile = [
        [0.0, 0.0], [0.15, 0.01], [0.165, 0.1], [0.17, 0.24], [0.19, 0.36],
        [0.215, 0.45], [0.2, 0.5], [0.15, 0.54], [0.07, 0.57], [0.0, 0.575]
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoProfile, 28), matHoodie);
    torso.scale.set(1, 1, 0.66);
    upper.add(torso);

    // Bolso canguru
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.09, 0.01), new THREE.MeshStandardMaterial({ color: 0x1b2230, roughness: 1 }));
    pocket.position.set(0, 0.17, -0.115);
    upper.add(pocket);

    // Ombros
    joint(new THREE.Vector3(-0.2, 0.47, 0), 0.075, matHoodie, upper);
    joint(new THREE.Vector3(0.2, 0.47, 0), 0.075, matHoodie, upper);

    // ---------- Cabeça + capuz ----------
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.7, -0.02);
    headGroup.rotation.x = 0.12; // olhando um pouco para baixo, para a tela
    upper.add(headGroup);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 12), matSkin);
    neck.position.set(0, -0.12, 0.01);
    headGroup.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.098, 28, 20), matSkin);
    head.scale.set(0.92, 1.08, 1);
    headGroup.add(head);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.04, 8), matSkin);
    nose.rotation.x = -Math.PI / 2;
    nose.position.set(0, -0.005, -0.105);
    headGroup.add(nose);

    // Óculos refletindo a tela
    const lensMat = new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.85 });
    [-1, 1].forEach(side => {
        const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.026), lensMat);
        lens.position.set(side * 0.037, 0.022, -0.097);
        lens.rotation.y = Math.PI + side * 0.25;
        headGroup.add(lens);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.004, 0.004), new THREE.MeshBasicMaterial({ color: 0x0a0a0a }));
    bridge.position.set(0, 0.025, -0.1);
    headGroup.add(bridge);

    // Capuz: esfera deformada -> bico atrás, caimento nos ombros e abertura no rosto
    const R = 0.152;
    const hoodGeo = new THREE.SphereGeometry(R, 40, 30);
    const pos = hoodGeo.attributes.position;
    const v = new THREE.Vector3(), n = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        n.copy(v).normalize();
        // abertura frontal: empurra a frente para dentro, formando a moldura do rosto
        const front = THREE.MathUtils.smoothstep(-n.z, 0.42, 0.78) * THREE.MathUtils.smoothstep(0.62 - Math.abs(n.y), 0, 0.25);
        v.z += front * 0.2;
        // bico do capuz (topo/trás)
        const peak = Math.pow(Math.max(0, n.y * 0.6 + n.z * 0.8), 5);
        v.y += peak * 0.05;
        v.z += peak * 0.09;
        // caimento sobre os ombros
        if (n.y < 0) {
            const drop = -n.y;
            v.y -= drop * 0.05;
            v.x *= 1 + drop * 0.35;
            v.z *= 1 + drop * 0.15;
        }
        pos.setXYZ(i, v.x, v.y, v.z);
    }
    hoodGeo.computeVertexNormals();
    const hood = new THREE.Mesh(hoodGeo, matHoodie);
    hood.position.set(0, 0.02, 0.018);
    headGroup.add(hood);
    const hoodInner = new THREE.Mesh(hoodGeo, matHoodInner);
    hoodInner.position.copy(hood.position);
    hoodInner.scale.setScalar(0.97);
    headGroup.add(hoodInner);

    // Cordões do moletom
    [-1, 1].forEach(side => {
        const s = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.13, 6), matString);
        s.position.set(side * 0.04, 0.47, -0.135);
        s.rotation.x = 0.25;
        upper.add(s);
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.015, 6), matString);
        tip.position.set(side * 0.04, 0.4, -0.152);
        upper.add(tip);
    });

    // ---------- Braços (coordenadas do mundo) ----------
    group.updateMatrixWorld(true);
    const arms = [-1, 1].map(side => {
        const shoulder = upper.localToWorld(new THREE.Vector3(side * 0.2, 0.47, 0));
        const elbow = new THREE.Vector3(side * 0.27, 0.86, 0.5);
        const wrist = new THREE.Vector3(side * 0.12, 0.82, 0.2);
        segment(shoulder, elbow, 0.07, 0.06, matHoodie);
        joint(elbow, 0.06, matHoodie);
        segment(elbow, wrist, 0.06, 0.05, matHoodie);
        // punho do moletom
        const cuff = joint(wrist, 0.051, matHoodie);
        cuff.scale.set(1, 1, 0.6);
        const hand = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.025, 0.09), matSkin);
        hand.geometry.translate(0, 0, -0.045);
        hand.position.set(wrist.x, wrist.y - 0.005, wrist.z - 0.02);
        hand.rotation.y = side * 0.2;
        group.add(hand);
        return { hand, base: hand.position.clone(), side };
    });

    function update(time, animate) {
        if (!animate) return;
        arms.forEach(({ hand, base }, i) => {
            const tap = Math.max(0, Math.sin(time * 14 + i * Math.PI)) * 0.014;
            hand.position.set(base.x + Math.sin(time * 3 + i) * 0.01, base.y + tap, base.z);
            hand.rotation.x = -tap * 4;
        });
        headGroup.rotation.y = Math.sin(time * 0.6) * 0.1;
        headGroup.rotation.x = 0.12 + Math.sin(time * 1.3) * 0.025;
        upper.rotation.x = -0.28 + Math.sin(time * 1.5) * 0.006; // respiração
    }

    return { group, update };
}
