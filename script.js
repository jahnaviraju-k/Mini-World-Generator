const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('threeCanvas') });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 7.5);
scene.add(light);

const controls = new THREE.OrbitControls(camera, renderer.domElement);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshStandardMaterial({ color: 0x228b22 })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

camera.position.set(0, 10, 20);
controls.update();

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

function addTree(x, z) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 1),
    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
  );
  trunk.position.set(x, 0.5, z);
  scene.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.ConeGeometry(0.8, 1.5, 8),
    new THREE.MeshStandardMaterial({ color: 0x006400 })
  );
  leaves.position.set(x, 1.7, z);
  scene.add(leaves);
}

function addSun() {
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffff00 })
  );
  sun.position.set(10, 10, -10);
  scene.add(sun);
}

function addMountain(x, z) {
  const mountain = new THREE.Mesh(
    new THREE.ConeGeometry(3, 5, 4),
    new THREE.MeshStandardMaterial({ color: 0x808080 })
  );
  mountain.position.set(x, 2.5, z);
  scene.add(mountain);
}

function generateScene() {
  for (let i = scene.children.length - 1; i >= 0; i--) {
    const obj = scene.children[i];
    if (
      obj !== camera &&
      obj !== light &&
      obj !== ground &&
      obj.type !== 'AmbientLight'
    ) {
      scene.remove(obj);
    }
  }

  const prompt = document.getElementById('scenePrompt').value.toLowerCase();

  if (prompt.includes('tree')) {
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * 20 - 10;
      const z = Math.random() * 20 - 10;
      addTree(x, z);
    }
  }

  if (prompt.includes('sun')) {
    addSun();
  }

  if (prompt.includes('mountain')) {
    for (let i = 0; i < 3; i++) {
      const x = Math.random() * 30 - 15;
      const z = Math.random() * 30 - 15;
      addMountain(x, z);
    }
  }
}
