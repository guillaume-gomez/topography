import { useCallback } from "react";
import { useThree } from "@react-three/fiber";
import { type CameraControls } from "@react-three/drei";
import { useTopographyShape } from "./useObjectByName";

const CAMERA_PADDING = 1;

export function useCameraActions() {
  const controls = useThree((state) => state.controls) as CameraControls | null;
  const getTopography = useTopographyShape();

  const recenterCamera = useCallback(async () => {
    const topography = getTopography();
    if (!topography || !controls) return;
    await controls.fitToBox(topography, true, {
      paddingLeft: CAMERA_PADDING,
      paddingRight: CAMERA_PADDING,
      paddingBottom: CAMERA_PADDING,
      paddingTop: CAMERA_PADDING,
    });
  }, [controls, getTopography]);

  const moveTopDown = useCallback(async () => {
    if (!controls) return;
    await controls.setPosition(0, 400, 0, true);
  }, [controls]);

  return { recenterCamera, moveTopDown };
}