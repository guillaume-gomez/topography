import { Suspense, useMemo } from 'react';
import { maxBy } from "lodash";

import FallBackLoader from "./FallBackLoader";
import TopographyWrapper from "./TopographyWrapper";
//import Frame from "./Frame";
import MarbleBase from "./MarbleBase";
import { Globals } from '@react-spring/three';
import { TOPOGRAPHY_SHAPE } from "../../hooks/useObjectByName";
import { type Shape } from "../../hooks/useTopography";
import useCameraActions from "../../hooks/useCameraActions";
import Print3DButton from "./UI/Print3DButton";
import Slider3DHandler from "./UI/Slider3DHandler";

// https://github.com/pmndrs/react-spring/issues/1586
Globals.assign({
  frameLoop: "always",
});


interface SceneProps {
  shapes: Shape[];
  widthTerrain: number;
  heightTerrain: number;
  optimized: boolean;
  marbleText: string;
}

const FrameHeight = 30;

function Scene({ 
  shapes,
  widthTerrain,
  heightTerrain,
  optimized,
  marbleText
} : SceneProps) {
  const { recenterCamera } = useCameraActions();
  const maxElevation = useMemo(() => {
    return maxBy(shapes, "elevation")!.elevation;
  }, [shapes]);

  const widthMarble = widthTerrain * 1.1;
  const heightMarble = heightTerrain * 1.25;

  return (
    <Suspense fallback={<FallBackLoader/>} >
     <group
        position={[-widthTerrain/2, FrameHeight, heightTerrain/2]}
        rotation={[-Math.PI / 2, 0, 0]}
        name={TOPOGRAPHY_SHAPE}
        onDoubleClick={() => recenterCamera()}
      >
        {
          shapes.map((shape) => {
            return (
              <TopographyWrapper
                key={shape.id}
                shape={shape}
                maxElevation={maxElevation}
                optimized={optimized}
                widthTerrain={widthTerrain}
                heightTerrain={heightTerrain}
              />
            )
          })
        }
      </group>

      <MarbleBase
        position={[0, -0, 0]}
        size={[widthMarble, 50, heightMarble]}
        text={marbleText}
      >
        <Print3DButton
          position={[-widthMarble/2 + 50, 0, (heightMarble)/2]}
          shapes={shapes}
          widthTerrain={widthTerrain}
          heightTerrain={heightTerrain}
        />
        <Slider3DHandler
          position={[-widthMarble/2 + 165, -8, (heightMarble)/2 + 2]}
        />
      </MarbleBase>
      {/*<Frame width={widthTerrain} height={heightTerrain} depth={BaseHeight} position={[0, 0, (heightTerrain)/2]}/>*/}
    </Suspense>
  );
};

export default Scene;