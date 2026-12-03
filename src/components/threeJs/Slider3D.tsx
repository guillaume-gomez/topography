import { MeshPhysicalMaterial, MathUtils } from "three";
import { useSpring, animated } from '@react-spring/three';

interface Slider3DProps {
  value: number;
  min: number;
  max: number;
}

const materialFrame = new MeshPhysicalMaterial({
  thickness:0.1,roughness:0.35, metalness: 0.6,reflectivity: 0.4, color: 0x060f14, emissive: 0x000000
});

function clamp()

function Slider3D({ value, min, max } : Slider3DProps) {
	const thickness = 3;
  const width = 50;
  const height = 10;
  const sliderWidth = 5;


  const minBorder = -width / 2 + sliderWidth;
  const maxBorder =  width / 2 - sliderWidth;

  const [animatedProps] = useSpring({
    x: MathUtils.mapLinear(value, min, max, minBorder, maxBorder),
    config: { duration: 200 }
  }, [value]);

  
  // 0% -> (-width/2 + sliderWidth)
  // 100% -> (width/2 - sliderWidth)
 // console.log()
  

	return (
    <group>
      <animated.mesh
        position-x={animatedProps.x}
        position-y={height/2}
        position-z={0.5}
        //material={materialFrame}
      >
        <meshStandardMaterial color="blue" />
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