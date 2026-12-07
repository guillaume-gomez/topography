import { useRef, useContext, useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { type Mesh } from "three";
import { GizmoHelper, GizmoViewport, Stage, Stats, CameraControls, PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom, ToneMapping, TiltShift } from '@react-three/postprocessing';
import CameraControlsImpl from 'camera-controls';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import Scene from "./Scene";
import SceneBackground from "./SceneBackground";
import GalleryRoom from "./GalleryRoom";
import { type Shape } from "../../hooks/useTopography";
import { RendererContext } from "../../context/RendererContextWrapper";

const { MODE } = import.meta.env;

const CAMERA_PADDING = 1;

interface ThreeJsRendererProps {
  shapes: Shape[];
  widthTerrain: number;
  heightTerrain: number;
  marbleText: string;
}

function ThreejsRenderer({
  shapes,
  widthTerrain,
  heightTerrain,
  marbleText
} : ThreeJsRendererProps ): React.ReactElement {
  const {
    animationState,
    isLight,
    enableBloom
  } = useContext(RendererContext);
  const cameraControllerRef = useRef<CameraControls>(null);
  const meshRef = useRef<Mesh|null>(null);
  const [dpr, setDpr] = useState<number>(() => window.devicePixelRatio);
  const [optimized, setOptimized] = useState<boolean>(false);

  useEffect(() => {
    if (!cameraControllerRef.current) return;
    //disable pan on mobile
    cameraControllerRef.current.touches.two = CameraControlsImpl.ACTION.TOUCH_DOLLY; // garde le zoom, retire le pan
    cameraControllerRef.current.touches.three = CameraControlsImpl.ACTION.NONE; // désactive complètement
  }, [cameraControllerRef.current]);

  useEffect(() => {
    if(animationState === "started") {
      onAnimationStart();
    }
    if(animationState === "ended") {
      onAnimationEnd();
    }
  },[animationState]);

  useEffect(() => {
    if(!isLight) {
      moveTopDown();
    }
  }, [isLight]);

  async function recenterCamera() {
    if(!meshRef.current || !cameraControllerRef.current) {
      return;
    }
    await cameraControllerRef.current.fitToBox(meshRef.current, true,
      { 
        paddingLeft: CAMERA_PADDING,
        paddingRight: CAMERA_PADDING, 
        paddingBottom: CAMERA_PADDING,
        paddingTop: CAMERA_PADDING
      }
    );

  }

  async function moveTopDown() {
    if(!meshRef.current || !cameraControllerRef.current) {
      return;
    }
    await cameraControllerRef.current.setPosition(0, 400, 0, true);

    //recenterCamera();
  }

  async function onAnimationEnd() {
     recenterCamera();
  }

  function onAnimationStart() {
    recenterCamera();
  }

  return (
      <Canvas
        camera={{ position: [0, 300, 450], fov: 75, near: 10, far: 3000 }}
        dpr={Math.min(dpr, window.devicePixelRatio)}
        shadows
        className="rounded-xl hover:cursor-grabbing w-full h-full"
        id="three-js-renderer"
      >
        <SceneBackground/>
        {/* outside <Stage> so its huge bounding box doesn't push the contact shadows away */}
        <Suspense fallback={null}>
          <GalleryRoom />
        </Suspense>
        <ambientLight intensity={1.5} />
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
              setDpr((currentDpr) => Math.min(window.devicePixelRatio, currentDpr * 1.2));
              setOptimized(false);
            }}
        >
          <Stage
            adjustCamera={false}
            center={{ disable: true }}
            intensity={1}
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
              meshRef={meshRef}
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
          <ToneMapping  mode={ToneMappingMode.UNCHARTED2} />
          { enableBloom ?
            <Bloom mipmapBlur={!optimized} luminanceThreshold={4} intensity={0.6} levels={10} /> :
            <></>
          }
        </EffectComposer>
        <CameraControls
          ref={cameraControllerRef}
          makeDefault
          smoothTime={1.0}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2.5}
          minAzimuthAngle={-Math.PI}
          maxAzimuthAngle={Math.PI}
          minDistance={200}
          maxDistance={900}
        />
      </Canvas>
  );
}

export default ThreejsRenderer;
