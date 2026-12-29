import Button3D from "./Button3D";
import { Svg } from '@react-three/drei';
import useExportShapes from "../../../hooks/useExportShapes";

interface Print3DButtonProps {
  position: [number, number, number];
  widthTerrain: number;
  heightTerrain: number;
  shapes: Shape[]
}


function Print3DButton({ position, shapes, widthTerrain, heightTerrain } : Print3DButtonProps) {
  const printShapes = useExportShapes({ width: widthTerrain, height: heightTerrain });
  const depth = 10;


  function print() {
    printShapes(shapes)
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