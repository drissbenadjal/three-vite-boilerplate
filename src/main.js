import './style.css'
import * as THREE from 'three/webgpu'
import { Fn, uv, vec3 } from 'three/tsl'


// Configuration de la scène Three.js
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
const renderer = new THREE.WebGPURenderer()

await renderer.init()

scene.backgroundNode = vec3(0.1, 0.1, 0.1)

renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

// Création d'un cube
const geometry = new THREE.BoxGeometry(1, 1, 1)

const material = new THREE.MeshBasicNodeMaterial();
export const returnUV = Fn( () => {
  return uv();
} );
material.fragmentNode = returnUV();
const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

// Position de la caméra
camera.position.z = 5

// Boucle d'animation
function animate() {
  requestAnimationFrame(animate)

  // Rotation du cube
  cube.rotation.x += 0.01
  cube.rotation.y += 0.01

  renderer.render(scene, camera)
}

animate()

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})