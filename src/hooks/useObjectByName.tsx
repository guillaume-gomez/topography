import { useCallback } from "react";
import { useThree } from "@react-three/fiber";
import { type Object3D } from "three";

export const TOPOGRAPHY_SHAPE = "togography_group";

export function useObjectByName<T extends Object3D = Object3D>(name: string) {
  const scene = useThree((state) => state.scene);
  return useCallback(
    () => scene.getObjectByName(name) as T | undefined,
    [scene, name]
  );
}

export function useTopographyShape() {
  return useObjectByName(TOPOGRAPHY_SHAPE);
}