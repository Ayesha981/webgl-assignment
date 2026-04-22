//
// Create Scene, Camera, Renderer
//

const scene = new THREE.Scene();

// Camera (what we see through)
const camera = new THREE.PerspectiveCamera(
    75, 
    window.innerWidth / window.innerHeight, 
    0.1, 
    1000
);

// Renderer (draws everything on screen)
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);

// Add renderer to webpage
document.body.appendChild(renderer.domElement);

// Move camera slightly away so we can see object
camera.position.z = 5;

//
// Create 5-vertex polygon (Pentagon)
//

// Geometry object
const geometry = new THREE.BufferGeometry();

// 5 vertices (x, y, z)
const vertices = new Float32Array([
    0.0,  1.0, 0.0,   // top
   -1.0,  0.5, 0.0,   // left top
   -0.6, -1.0, 0.0,   // left bottom
    0.6, -1.0, 0.0,   // right bottom
    1.0,  0.5, 0.0    // right top
]);

//
// Define triangles (connect vertices)
//

const indices = [
    0, 1, 2,
    0, 2, 3,
    0, 3, 4
];

geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(vertices, 3)
);

geometry.setIndex(indices);

// Makes lighting smoother
geometry.computeVertexNormals();

const material = new THREE.MeshBasicMaterial({
    color: 0xff0000
});

const polygon = new THREE.Mesh(geometry, material);
scene.add(polygon);

//
// STEP 4: Animation loop (spinning)
//

function animate() {
    requestAnimationFrame(animate);

    // Spin on X and Y axis
    polygon.rotation.x += 0.01;
    polygon.rotation.y += 0.01;

    renderer.render(scene, camera);
}

// Start animation
animate();

