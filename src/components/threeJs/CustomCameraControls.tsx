import { useRef, useEffect, useContext } from "react";
import { CameraControls } from "@react-three/drei";
import CameraControlsImpl from "camera-controls";
import { RendererContext } from "../../context/RendererContextWrapper";
import useCameraActions from "../../hooks/useCameraActions";

// this wrapper is here to use UseCameraActions (which use useThree in it)
function CustomCameraControls() {
  const { moveTopDown } = useCameraActions();
  const {
    isLight
  } = useContext(RendererContext);
  const cameraControllerRef = useRef<CameraControls>(null);


  useEffect(() => {
    if (!cameraControllerRef.current) return;
    //disable pan on mobile
    cameraControllerRef.current.touches.two = CameraControlsImpl.ACTION.TOUCH_DOLLY;
    cameraControllerRef.current.touches.three = CameraControlsImpl.ACTION.NONE;
  }, []);

  useEffect(() => {
    if (!isLight) {
      moveTopDown();
    }
  }, [isLight, moveTopDown]);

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