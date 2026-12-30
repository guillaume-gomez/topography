import { useState } from "react";
import Slider3D from "./Slider3D";
import HtmlForm from "./HtmlForm";

interface Slider3DHandlerProps {
  position: [number, number, number];
}


function Slider3DHandler({position} : Slider3DHandlerProps) {
  const [value, setValue] = useState<number>(10);
  const [opened, setOpened] = useState<boolean>(false);

  function changeSlider() {
    setOpened(true)
  }
  return (
    <>
      <HtmlForm
        onClose={() => setOpened(false)}
        opened={opened}
        position={[ position[0], position[1] + 32, position[2] ]}
        >
        <input
          className={`input input-primary validator input-xs`}
          type="number"
          min={0}
          max={100}
          step={2}
          value={value}
          autoFocus
          onChange={(e) => {
              const possibleValue = parseInt(e.target.value);
              if(possibleValue < 0 || position > 100) {
                return;
              }
              setValue(possibleValue);
            }
          }
          onBlur={() => setOpened(false)}
        />
      </HtmlForm>
      <Slider3D
        position={position}
        min={0}
        max={100}
        value={value}
        onClick={changeSlider}
      />
    </>
  )
}

export default Slider3DHandler;