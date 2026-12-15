import { useContext, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { GizmoHelper, GizmoViewport, Stage, Stats, PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom, ToneMapping, TiltShift, N8AO } from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import Scene from "./Scene";
import SceneBackground from "./SceneBackground";
import GalleryRoom from "./GalleryRoom";
import { type Shape } from "../../hooks/useTopography";
import { RendererContext } from "../../context/RendererContextWrapper";
import CustomCameraControls from "./CustomCameraControls";

const { MODE } = import.meta.env;

interface ThreeJsRendererProps {
  shapes: Shape[];
  widthTerrain: number;
  heightTerrain: number;
  marbleText: string;
}

const MAX_DPR = 1.5;

function ThreejsRenderer({
  shapes,
  widthTerrain,
  heightTerrain,
  marbleText
} : ThreeJsRendererProps ): React.ReactElement {
  const {
    isLight,
    enableBloom
  } = useContext(RendererContext);
  const [dpr, setDpr] = useState<number>(() => Math.min(window.devicePixelRatio, MAX_DPR));
  const [optimized, setOptimized] = useState<boolean>(false);

  return (
      <Canvas
        camera={{ position: [0, 300, 450], fov: 75, near: 10, far: 3000 }}
        dpr={Math.min(window.devicePixelRatio, dpr)}
        shadows="soft"
        className="rounded-xl hover:cursor-grabbing w-full h-full"
        id="three-js-renderer"
      >
        <SceneBackground/>
        {/* outside <Stage> so its huge bounding box doesn't push the contact shadows away */}
        <Suspense fallback={null}>
          <GalleryRoom />
        </Suspense>
        <directionalLight
          position={[100, 300, 150]}
          intensity={3}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={1500}
          shadow-camera-left={-(widthTerrain + 100)}
          shadow-camera-right={(widthTerrain + 100)}
          shadow-camera-top={(heightTerrain + 100)}
          shadow-camera-bottom={-(heightTerrain + 100)}
        />
        <PerformanceMonitor
            bounds={() => [30, 500]} // frame/second limit to trigger functions
            flipflops={1} // maximum changes before onFallback
            onDecline={() => {
              setDpr((currentDpr) => Math.max(0.5, currentDpr * 0.8)); // lower dpr by 20%
              setOptimized(true);
            }}
            onIncline={() => {
              setDpr((currentDpr) => Math.min(window.devicePixelRatio, MAX_DPR, currentDpr * 1.2));
              setOptimized(false);
            }}
        >
          <Stage
            adjustCamera={false}
            center={{ disable: true }}
            intensity={0}
            environment={{ preset: "warehouse", background: false, ground: false }}
            shadows={{
              position: [0, -200, 0],
              type: "contact",
              opacity: isLight ? 0.4 : 0.0,
              blur: 4,
              offset: 5,
              scale: 1,
              width: widthTerrain *1.3,
              height: heightTerrain * 1.3,
              resolution: 256,
              color:"#000000"
            }}
          >
            <Scene
              shapes={shapes}
              widthTerrain={widthTerrain}
              heightTerrain={heightTerrain}
              optimized={optimized}
              marbleText={marbleText}
            />
          </Stage>
        </PerformanceMonitor>
        { MODE === "development" &&
          <GizmoHelper alignment="bottom-right" margin={[100, 100]}>
            <GizmoViewport labelColor="white" axisHeadScale={1} />
          </GizmoHelper>
        }
        { import.meta.env.MODE === "development" ? <Stats/> : <></> }
        <EffectComposer enableNormalPass={false}>
          { !optimized ?
            <TiltShift offset={0.30} focusArea={0.50} feather={0.5} blendFunction={BlendFunction.NORMAL} /> :
            <></>
          }
          <N8AO
            aoRadius={6}
            distanceFalloff={1}
            intensity={2.5}
            quality={optimized ? 'performance' : 'medium'}
            halfRes={optimized}
          />
          <ToneMapping  mode={ToneMappingMode.UNCHARTED2} />
          { enableBloom ?
            <Bloom mipmapBlur={!optimized} luminanceThreshold={4} intensity={0.6} levels={10} /> :
            <></>
          }
        </EffectComposer>
        <CustomCameraControls/>
      </Canvas>
  );
}

export default ThreejsRenderer;
