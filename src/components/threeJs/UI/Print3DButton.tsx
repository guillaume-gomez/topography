import Button3D from "./Button3D";
import { useLoader, useThree } from '@react-three/fiber';
import { Svg } from '@react-three/drei';
import useExportShapes from "../../../hooks/useExportShapes";

interface Print3DButtonProps {
  position: [number, number, number];
}


function Print3DButton({ position } : Print3DButtonProps) {
  const depth = 10;
  //const print = useExportShapes({width: 500, height: 500});

  function onClick() {
    //print(shapes);
  }

  return (
    <Button3D
      width={30}
      height={20}
      depth={depth}
      position={position}
      onClick={onClick}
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