import { MeshPhysicalMaterial } from "three";


const materialFrame = new MeshPhysicalMaterial({
  thickness:0.1,roughness:0.35, metalness: 0.6,reflectivity: 0.4, color: 0x060f14, emissive: 0x000000
});

function Slider3D() {
	const thickness = 3;
  const width = 50;
  const height = 20;

	return (
    <group>
      {/* top */}
      <mesh
        position={[0, height, 0]}
        material={materialFrame}
      >
        <boxGeometry args={[width, thickness, 0.5]} />
      </mesh>

      {/* bottom */}
      <mesh
        position={[0, 0, 0]}
        material={materialFrame}
      >
        <boxGeometry args={[width, thickness, 0.5]} />
      </mesh>

      {/* left */}
      <mesh
        position={[-width/2 + thickness/2, height/2, 0]}
        material={materialFrame}
      >
        <boxGeometry args={[thickness, height, 0.5]} />
      </mesh>

      {/* right */}
      <mesh
        position={[width/2 - thickness/2, height/2, 0]}
        material={materialFrame}
      >
        <boxGeometry args={[thickness, height, 0.5]} />
      </mesh>
    </group>
  );
}

export default Slider3D;