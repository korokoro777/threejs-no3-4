import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const scene = new THREE.Scene();
const renderer = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(renderer.domElement);
const cameraPole = new THREE.Object3D();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  1,
  200
);
camera.position.z = 5;
const controls = new OrbitControls( camera, renderer.domElement );
scene.add(cameraPole);
cameraPole.add(camera);
const directionalLight = new THREE.DirectionalLight(0xffffff);
camera.add(directionalLight);
const vertices = [
    // front
    { pos: [-1, -1,  1], norm: [ 0,  0,  1]},
    { pos: [ 1, -1,  1], norm: [ 0,  0,  1]},
    { pos: [-1,  1,  1], norm: [ 0,  0,  1]},
    { pos: [ 1,  1,  1], norm: [ 0,  0,  1]},
    // right
    { pos: [ 1, -1,  1], norm: [ 1,  0,  0]},
    { pos: [ 1, -1, -1], norm: [ 1,  0,  0]},
    { pos: [ 1,  1,  1], norm: [ 1,  0,  0]},
    { pos: [ 1,  1, -1], norm: [ 1,  0,  0]},
    // back
    { pos: [ 1, -1, -1], norm: [ 0,  0, -1]},
    { pos: [-1, -1, -1], norm: [ 0,  0, -1]},
    { pos: [ 1,  1, -1], norm: [ 0,  0, -1]},
    { pos: [-1,  1, -1], norm: [ 0,  0, -1]},
    // left
    { pos: [-1, -1, -1], norm: [-1,  0,  0]},
    { pos: [-1, -1,  1], norm: [-1,  0,  0]},
    { pos: [-1,  1, -1], norm: [-1,  0,  0]},
    { pos: [-1,  1,  1], norm: [-1,  0,  0]},
    // top
    { pos: [ 1,  1, -1], norm: [ 0,  1,  0]},
    { pos: [-1,  1, -1], norm: [ 0,  1,  0]},
    { pos: [ 1,  1,  1], norm: [ 0,  1,  0]},
    { pos: [-1,  1,  1], norm: [ 0,  1,  0]},
    // bottom
    { pos: [ 1, -1,  1], norm: [ 0, -1,  0]},
    { pos: [-1, -1,  1], norm: [ 0, -1,  0]},
    { pos: [ 1, -1, -1], norm: [ 0, -1,  0]},
    { pos: [-1, -1, -1], norm: [ 0, -1,  0]},
];
const NUM = 3000
const positions = [];
const normals = [];
for (const vertex of vertices) {
  positions.push(...vertex.pos);
  normals.push(...vertex.norm);
}
const geometry = new THREE.BufferGeometry();
geometry.setAttribute(
  'position',
  new THREE.BufferAttribute(new Int8Array(positions), 3)
);
geometry.setAttribute(
  'normal',
  new THREE.BufferAttribute(new Int8Array(normals), 3)
);
geometry.setIndex([
  0,  1,  2,   2,  1,  3,
  4,  5,  6,   6,  5,  7,
  8,  9, 10,  10,  9, 11,
  12, 13, 14,  14, 13, 15,
  16, 17, 18,  18, 17, 19,
  20, 21, 22,  22, 21, 23,
]);
//色の配列
const colors = []
//立方体の頂点の数＊３　この数より多ければ良い
for (var i = 0; i < 24 * 3; i++) {
   colors[i] = Math.random();
   colors[i + 1] = Math.random();
   colors[i + 2] = Math.random();
}
geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3));
//NUM個のメッシュ作成
for (let i = 0; i < NUM; i++) {
  const x = 200 * (Math.random() - 0.5);
  const y = 200 * (Math.random() - 0.5);
  const z = 200 * (Math.random() - 0.5);
  //マテリアルのvertexColorsをtrueにする
  const material = new THREE.MeshLambertMaterial({ vertexColors: true });
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);
  cube.position.set(x,y,z);
}

init();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", init);
function animate() {
  cameraPole.rotation.y += 0.005
  renderer.render(scene, camera);
}
function init() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
function rand(min, max) {
  if (max === undefined) {
    max = min;
    min = 0;
  }
  return min + (max - min) * Math.random();
}
function randomColor() {
  return `hsl(${rand(360) | 0}, ${rand(50, 100) | 0}%, 50%)`;
}
