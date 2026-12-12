import { useMemo, useContext, useEffect, type Ref } from "react";
import { CanvasTexture, SRGBColorSpace, MeshLambertMaterial, Group } from "three";
import { lerpColors, rgbToHex } from "../../colorUtils";
import useDayNightMaterial from "../../hooks/useDayNightMaterial";
import { SettingsContext } from "../../context/SettingsContextWrapper";

interface MapScaleProps {
  backgroundColor?: string;
  position: [number, number, number];
  rotation: [number, number, number];
  onClick: () => void;
  ref: Ref<Group>;
}

const Width = 512;
const Height = 64;


function MapScale({
  backgroundColor = "transparent",
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  onClick,
  ref
}: MapScaleProps) {

  const {
    colorFrom,
    colorTo,
    numberOfLayers
  } = useContext(SettingsContext);

  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = Width;
    canvas.height = Height;

    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const stripeWidth = canvas.width/numberOfLayers;

    const colors = lerpColors(colorFrom, colorTo, numberOfLayers);
    for(let index = 0; index < numberOfLayers; index++) {
      ctx.fillStyle = rgbToHex(colors[index]);
      ctx.fillRect(stripeWidth * index, 0, stripeWidth, canvas.height);
    }

    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, [backgroundColor, colorFrom, colorTo, numberOfLayers]);

  const { material, reloadMaterial } = useDayNightMaterial({ map: texture }, MeshLambertMaterial);

  useEffect(() => {
    reloadMaterial({ map: texture });
    return () => texture.dispose();
  }, [texture]);

  return (
    <group ref={ref} position={position} rotation={rotation} onClick={onClick}>
      <mesh scale={0.35} material={material}>
        <planeGeometry args={[Width, Height]} />
      </mesh>
    </group>
  );
};

export default MapScale;
