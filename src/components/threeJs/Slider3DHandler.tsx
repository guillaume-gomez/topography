import { useState } from "react";
import Slider3D from "./Slider3D";
import { Html } from '@react-three/drei';


interface Slider3DHandlerProps {
  position: [number, number, number];
}


function Slider3DHandler({position} : Slider3DHandlerProps) {
  const [value, setValue] = useState<number>(10);
  const [openDropdown, setOpenDropdown] = useState<boolean>(false);

  function changeSlider() {
    setOpenDropdown(true)
  }
  return (
    <>
      <Html
        occlude
        onOcclude={() =>setOpenDropdown(false)}
        style={{
          transition: 'all 0.5s',
          opacity: !openDropdown ? 0 : 1,
          transform: `scale(${!openDropdown ? 0.5 : 1})`
        }}
        scale={20}
        rotation={[0, 0, 0]}
        position={[ position[0], position[1] + 32, position[2] ]}
        transform
        center
        prepend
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
          onBlur={() => setOpenDropdown(false)}
        />
      </Html>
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