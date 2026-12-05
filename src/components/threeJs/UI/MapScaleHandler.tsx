import { useState, useContext } from "react";
import { Html } from '@react-three/drei';
import HtmlForm from "./HtmlForm";
import MapScale from "../MapScale";
import ColorBlobInput from "../../../components/ColorBlobInput";
import Card from "../../../components/Card";
import { SettingsContext } from "../../../context/SettingsContextWrapper";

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
  return (
     <>
      <HtmlForm
        onClose={() => setOpened(false)}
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
          rotation={[-Math.PI / 2, 0, 0]}
          position={position}
          onClick={() => setOpened(true)}
        />
    </>

  );
}

export default MapScaleHandler;