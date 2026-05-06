// Import Three.js library
import * as THREE from 'three';

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Three.js Scene Setup
let scene, camera, renderer;
let cube, sphere, orb;

function initThreeJS() {
  const container = document.getElementById('canvas-container');
  
  // Scene setup
  scene = new THREE.Scene();
  scene.background = null;
  
  // Camera
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / (window.innerHeight - 256), 0.1, 1000);
  camera.position.set(0, 0, 10);
  
  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight - 256);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);
  
  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);
  
  const pointLight1 = new THREE.PointLight(0xffffff, 1.2);
  pointLight1.position.set(15, 15, 15);
  scene.add(pointLight1);
  
  const pointLight2 = new THREE.PointLight(0x00d4ff, 0.8);
  pointLight2.position.set(-15, -15, -10);
  scene.add(pointLight2);
  
  const pointLight3 = new THREE.PointLight(0xff0055, 0.6);
  pointLight3.position.set(10, -10, 5);
  scene.add(pointLight3);
  
  // Create cube
  const cubeGeometry = new THREE.BoxGeometry(2.5, 2.5, 2.5);
  const cubeMaterial = new THREE.MeshPhongMaterial({
    color: 0x00d4ff,
    emissive: 0x0088ff,
    wireframe: true,
    transparent: true,
    opacity: 0.7
  });
  cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
  cube.position.set(0, 0, 0);
  scene.add(cube);
  
  // Create sphere
  const sphereGeometry = new THREE.SphereGeometry(1.5, 32, 32);
  const sphereMaterial = new THREE.MeshPhongMaterial({
    color: 0xff0055,
    emissive: 0xff3366,
    wireframe: true,
    transparent: true,
    opacity: 0.5
  });
  sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
  sphere.position.set(0, 3, -2);
  scene.add(sphere);
  
  // Create floating orb
  const orbGeometry = new THREE.SphereGeometry(1, 32, 32);
  const orbMaterial = new THREE.MeshPhongMaterial({
    color: 0x00ff88,
    emissive: 0x00cc66,
    wireframe: true,
    transparent: true,
    opacity: 0.6
  });
  orb = new THREE.Mesh(orbGeometry, orbMaterial);
  orb.position.set(-3.5, -2, -1);
  scene.add(orb);
  
  // Handle window resize
  window.addEventListener('resize', onWindowResize);
  
  // Start animation
  animate();
}

function animate() {
  requestAnimationFrame(animate);
  
  // Rotate cube
  if (cube) {
    cube.rotation.x += 0.003;
    cube.rotation.y += 0.005;
  }
  
  // Rotate sphere
  if (sphere) {
    sphere.rotation.x += 0.002;
    sphere.rotation.z += 0.003;
  }
  
  // Animate orb
  if (orb) {
    orb.position.y = Math.sin(Date.now() * 0.0015) * 1 - 2;
    orb.rotation.y += 0.01;
  }
  
  renderer.render(scene, camera);
}

function onWindowResize() {
  const container = document.getElementById('canvas-container');
  const width = window.innerWidth;
  const height = window.innerHeight - 256;
  
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initThreeJS);
} else {
  initThreeJS();
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
