import { useEffect, useRef } from "react";
import * as THREE from "three";

function App() {
  const mountRef = useRef(null);
  const keys = {};
  useEffect(() => {
    const handleKeyDown = (event) => {
      keys[event.key] = true;
    };

    const handleKeyUp = (event) => {
      keys[event.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    const mount = mountRef.current;

    //Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("skyblue");

    //Camera
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(900, 900);

    mount.appendChild(renderer.domElement);

    // Cube
    const geometry = new THREE.BoxGeometry();
    const materials = [
      new THREE.MeshBasicMaterial({ color: "red" }), // Right
      new THREE.MeshBasicMaterial({ color: "orange" }), // Left
      new THREE.MeshBasicMaterial({ color: "white" }), // Top
      new THREE.MeshBasicMaterial({ color: "yellow" }), // Bottom
      new THREE.MeshBasicMaterial({ color: "blue" }), // Front
      new THREE.MeshBasicMaterial({ color: "green" }), // Back
    ];

    const cube = new THREE.Mesh(geometry, materials);

    //Edges
    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: "black",
    });

    const outline = new THREE.LineSegments(edges, lineMaterial);

    cube.add(outline);

    scene.add(cube);

    function animate() {
      requestAnimationFrame(animate);

      if (keys["d"] || keys["ArrowRight"]) {
        cube.position.x += 0.05;
      }

      if (keys["a"] || keys["ArrowLeft"]) {
        cube.position.x -= 0.05;
      }

      if (keys["w"] || keys["ArrowUp"]) {
        cube.position.y += 0.05;
      }

      if (keys["s"] || keys["ArrowDown"]) {
        cube.position.y -= 0.05;
      }

      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    }

    animate();
    return () => {
      renderer.dispose();

      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef}></div>;
}

export default App;
