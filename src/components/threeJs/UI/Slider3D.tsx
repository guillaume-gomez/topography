import { MeshPhysicalMaterial, MathUtils } from "three";
import { useSpring, animated } from '@react-spring/three';

interface Slider3DProps {
  value: number;
  min: number;
  max: number;
  position: [number, number, number];
  onClick?: () => void;
}

const materialFrame = new MeshPhysicalMaterial({
  thickness:0.1,roughness:0.35, metalness: 0.6,reflectivity: 0.4, color: 0x060f14, emissive: 0x000000
});

function Slider3D({ value, min, max, position, onClick } : Slider3DProps) {
	const thickness = 3;
  const width = 100;
  const height = 20;
  const sliderWidth = 10;

  const minBorder = -width / 2 + sliderWidth;
  const maxBorder =  width / 2 - sliderWidth;

  const xClamp = MathUtils.clamp(value, min, max);

  const [animatedProps] = useSpring({
    x: MathUtils.mapLinear(xClamp, min, max, minBorder, maxBorder),
    config: { duration: 200 }
  }, [value]);

	return (
    <group
      position={position}
      onClick={onClick}
    >
      <animated.mesh
        position-x={animatedProps.x}
        position-y={height/2}
        position-z={0.5}
        //material={materialFrame}
      >
        <meshStandardMaterial
          color="#436e5a"
          roughness={1}
          metalness={0}
        />
        <boxGeometry args={[sliderWidth, height - thickness, 0.5]} />
      </animated.mesh>

      {/* background */}
      <mesh
        position={[0, height/2, -1]}
      >
        <meshStandardMaterial color="white" />
        <planeGeometry args={[width, height]} />
      </mesh>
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