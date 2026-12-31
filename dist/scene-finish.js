// Soft cool fill makes shaded faces easier to read beside the warm sun.
export function addSkyFill(three, scene, strength = 0.37) {
  const light = new three.DirectionalLight(0xadcaff, strength);
  light.position.set(-35, 45, -20);
  scene.add(light);
}

// Keep decorations in one draw call and out of the world’s hit targets.
export function meadow(three, points, height) {
  const geometry = new three.SphereGeometry(1, 8, 5);
  const material = new three.MeshStandardMaterial({ roughness: 0.76 });
  const plants = new three.InstancedMesh(geometry, material, points.length * 4);
  const pose = new three.Object3D();
  const colors = [0xff81b1, 0xffce65, 0xaf97ff, 0xfff3e2, 0x62bd94];
  const color = new three.Color();
  points.forEach(([x, z], i) => {
    for (let petal = 0; petal < 4; petal++) {
      const stem = petal === 0;
      const angle = (petal - 1) * Math.PI * 2 / 3 + i;
      pose.position.set(x + (stem ? 0 : 0.12 * Math.cos(angle)), height + (stem ? 0.13 : 0.31), z + (stem ? 0 : 0.12 * Math.sin(angle)));
      pose.scale.set(stem ? 0.06 : 0.13, stem ? 0.19 : 0.1, stem ? 0.06 : 0.13);
      pose.updateMatrix();
      const at = i * 4 + petal;
      plants.setMatrixAt(at, pose.matrix);
      plants.setColorAt(at, color.setHex(colors[stem ? 4 : i % 4]).convertSRGBToLinear());
    }
  });
  plants.frustumCulled = false; // the batch covers a wide area, its first plant does not
  return plants;
}
