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

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(500, 500);

    mount.appendChild(renderer.domElement);

    // Cube
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshBasicMaterial({
      color: "green",
      wireframe: true,
    });
    const cube = new THREE.Mesh(geometry, material);

    scene.add(cube);

    function animate() {
      requestAnimationFrame(animate);

      if (keys["ArrowRight"]) {
        cube.position.x += 0.05;
      }

      if (keys["ArrowLeft"]) {
        cube.position.x -= 0.05;
      }

      if (keys["ArrowUp"]) {
        cube.position.y += 0.05;
      }

      if (keys["ArrowDown"]) {
        cube.position.y -= 0.05;
      }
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
