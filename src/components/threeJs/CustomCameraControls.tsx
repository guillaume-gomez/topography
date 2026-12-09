import { useRef, useEffect, useContext } from "react";
import { CameraControls } from "@react-three/drei";
import CameraControlsImpl from "camera-controls";
import { RendererContext } from "../../context/RendererContextWrapper";
import { useTopographyShape } from "../../hooks/useObjectByName";

const CAMERA_PADDING = 1;

function CustomCameraControls() {
  const {
    animationState,
    isLight
  } = useContext(RendererContext);
  const cameraControllerRef = useRef<CameraControls>(null);
  const getTopography = useTopographyShape();

  useEffect(() => {
    if (!cameraControllerRef.current) return;
    //disable pan on mobile
    cameraControllerRef.current.touches.two = CameraControlsImpl.ACTION.TOUCH_DOLLY;
    cameraControllerRef.current.touches.three = CameraControlsImpl.ACTION.NONE;
  }, []);

  useEffect(() => {
    recenterCamera();
  }, [animationState]);

  useEffect(() => {
    if (!isLight) {
      moveTopDown();
    }
  }, [isLight]);

  async function recenterCamera() {
    const topography = getTopography();
    if (!topography || !cameraControllerRef.current) return;
    await cameraControllerRef.current.fitToBox(topography, true, {
      paddingLeft: CAMERA_PADDING,
      paddingRight: CAMERA_PADDING,
      paddingBottom: CAMERA_PADDING,
      paddingTop: CAMERA_PADDING,
    });
  }

  async function moveTopDown() {
    if (!cameraControllerRef.current) return;
    await cameraControllerRef.current.setPosition(0, 400, 0, true);
  }

  return (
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
  );
}

export default CustomCameraControls;