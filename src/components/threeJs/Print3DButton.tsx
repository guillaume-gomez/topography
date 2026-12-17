import Button3D from "./Button3D";
import { useLoader, useThree } from '@react-three/fiber';
import { Svg } from '@react-three/drei';

interface Print3DButtonProps {
  position: [number, number, number];
}


function Print3DButton({ position } : Print3DButtonProps) {
  const depth = 10;

  function print() {
    // call print action
  }

  return (
    <Button3D
      width={30}
      height={20}
      depth={depth}
      position={position}
      onDoubleClick={print}
    >
      <Svg 
        src={"./icons/printer.svg"}
        scale={0.019}
        position={[0, 20, depth/2 + 0.1]}
      />
    </Button3D>
  );
}

export default Print3DButton;