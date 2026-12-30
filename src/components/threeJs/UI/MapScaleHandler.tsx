import { useState, useContext, useRef } from "react";
import HtmlForm from "./HtmlForm";
import MapScale from "../MapScale";
import { Group } from "three";
import ColorBlobInput from "../../../components/ColorBlobInput";
import Card from "../../../components/Card";
import { SettingsContext } from "../../../context/SettingsContextWrapper";
import useCameraActions from "../../../hooks/useCameraActions";

interface MapScaleHandlerProps {
  position: [number, number, number];
}

function MapScaleHandler({ position } : MapScaleHandlerProps) {
  const [opened, setOpened] = useState<boolean>(false);
    const {
    setColorFrom,
    setColorTo,
    colorFrom,
    colorTo,
  } = useContext(SettingsContext);
  const { centerToObject, recenterCamera } = useCameraActions();
  const ref = useRef<Group>(null);

  return (
     <>
      <HtmlForm
        onClose={() => {
          if (!opened) {
            return;
          }
          setOpened(false);
          recenterCamera();
        }}
        opened={opened}
        position={[ position[0], position[1] + 32, position[2] ]}
        >
          <Card>
            <div className="flex flex-row gap-2">
              <ColorBlobInput
                value={colorFrom}
                onChange={(newColor) => setColorFrom(newColor)}
                animate={false}
              />
              <ColorBlobInput
                value={colorTo}
                onChange={(newColor) => setColorTo(newColor)}
                animate={false}
              />
            </div>
          </Card>
        </HtmlForm>
        <MapScale
          ref={ref}
          rotation={[-Math.PI / 2, 0, 0]}
          position={position}
          onClick={() => {
            setOpened(true);
            centerToObject(ref.current!);
          }}
        />
    </>

  );
}

export default MapScaleHandler;