import { MeshPhysicalMaterial } from "three";
import { useSpring, animated } from '@react-spring/three';
import { Text } from '@react-three/drei';

interface Select3DProps {
  selected: string;
  options: string[];
  position: [number, number, number];
  onClick?: () => void;
}


const AnimatedText = animated(Text);

const materialFrame = new MeshPhysicalMaterial({
  thickness:0.1,roughness:0.35, metalness: 0.6,reflectivity: 0.4, color: 0x060f14, emissive: 0x000000
});


function Select3D({ selected, options, position, onClick } : Select3DProps) {
  const thickness = 3;
  const width = 100;
  const height = 20;
  const lineHeight = 1;
  const fontSize = 15;

  const [{y}] = useSpring({
    y: computeYBasedOnSelected(selected),
    config: { duration: 250 }
  }, [selected]);

  function computeYBasedOnSelected(selected: string) {
    const index = options.indexOf(selected);

    if(index === -1) {
      return 0;
    }
    const step = fontSize * lineHeight;
    return height/2 + (index + 0.5) * step;
  }

  return (
    <group
      position={position}
      onClick={onClick}
    >
      <AnimatedText
        color="black"
        anchorX="center"
        anchorY="top"
        fontSize={fontSize}
        lineHeight={lineHeight}
        position-y={y}
        clipRect={y.to(yV => [
          -width/2,
          thickness/2 - yV,
          width/2,
          height - thickness/2 - yV
          ]
        )}
        position-z={0.5}
      >
        {options.join("\n")}
      </AnimatedText>

      {/* background */}
      <mesh
        position={[
          0, height/2, -1]}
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

export default Select3D;