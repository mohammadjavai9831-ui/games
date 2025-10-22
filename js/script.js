// import * as THREE from 'three'
// import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// const size = {
    //     width: canvas1.width,
//     height: canvas1.height
// };

// const scene = new THREE.Scene();
// scene.background = new THREE.Color(0xffffff);

// const box = new THREE.BoxGeometry(1, 1, 1);
// const material = new THREE.MeshStandardMaterial({ 
//     color: 0x00005f,
//     roughness: 0.3,
//     metalness: 0.7
// });
// const mesh = new THREE.Mesh(box, material);
// scene.add(mesh);

// const camera = new THREE.PerspectiveCamera(75, size.width / size.height, 0.1, 1000);
// camera.position.z = 5; 
// mesh.position.set(2,1,1);
// scene.add(camera);

// const renderer = new THREE.WebGLRenderer({
    //     canvas: canvas1,
    //     antialias: true,
    //     powerPreference: "high-performance"
// });

// renderer.setSize(size.width, size.height);
// renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
// renderer.outputColorSpace = THREE.SRGBColorSpace;
// renderer.toneMapping = THREE.ACESFilmicToneMapping;
// renderer.toneMappingExposure = 1;
// renderer.shadowMap.enabled = true;
// renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// renderer.physicallyCorrectLights = true;

// const controls = new OrbitControls(camera, renderer.domElement);
// controls.enableDamping = true;
// controls.dampingFactor = 0.05;

// const axesHelper = new THREE.AxesHelper(5);
// scene.add(axesHelper);

// const gridHelper = new THREE.GridHelper(10, 10); 
// scene.add(gridHelper);

// const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
// scene.add(ambientLight);

// const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
// directionalLight.position.set(5, 10, 7.5);
// directionalLight.castShadow = true;
// directionalLight.shadow.mapSize.width = 2048;
// directionalLight.shadow.mapSize.height = 2048;
// directionalLight.shadow.camera.near = 0.5;
// directionalLight.shadow.camera.far = 50;
// directionalLight.shadow.camera.left = -10;
// directionalLight.shadow.camera.right = 10;
// directionalLight.shadow.camera.top = 10;
// directionalLight.shadow.camera.bottom = -10;
// scene.add(directionalLight);

// mesh.castShadow = true;
// mesh.receiveShadow = true;

// function animate() {
    //     requestAnimationFrame(animate);
//     controls.update();
//     renderer.render(scene, camera);
// }
// animate();

// function handleResize() {
    //     camera.aspect = canvas1.clientWidth / canvas1.clientHeight;
//     camera.updateProjectionMatrix();
//     renderer.setSize(canvas1.clientWidth, canvas1.clientHeight);
// }

// window.addEventListener('resize', handleResize);
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('پیام شما با موفقیت ارسال شد!');
    this.reset();
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});