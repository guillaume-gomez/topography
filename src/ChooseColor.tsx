import { useState, useEffect, useContext } from "react";
import { useTrail } from '@react-spring/web';
import ColorInput from "./components/ColorInput";
import NumberInput from "./components/NumberInput";
import SwitchButton from "./components/SwitchButton";
import ColorCard from "./components/colorCard/ColorCard";
import ColorCardButton from "./components/colorCard/ColorCardButton";
import Card from "./components/Card";
import { lerpColors, rgbToHex } from "./colorUtils";
import { sample } from "lodash";
import { SoundsContext } from "./context/SoundsContextWrapper";

interface ChooseColorProps {
  onSubmit: (colorFrom: string, colorTo: string, layers: number) => void;
}

const COLORS = [
  "#D36135",
  "#7FB069",
  "#ECE4B7",
  "#E6AA68",
  "#EB5E55",
  "#C6D8D3",
  "#73937E",
  "#471323",
  "#5B2E48",
  "#DEB841",
  "#DE9E36",
  "#F4442E",
  "#BC5F04",
  "#FFA552",
  "#63C132",
  "#358600",
  "#9EE37D",
  "#274690",
  "#576CA8",
  "#DE541E",
  "#FF9FE5",
  "#FF858D",
  "#2A9D8F",
  "#264653",
  "#355070",
  "#8AC6D0",
  "#2E294E",
  "#9381FF",
  "#D4C1EC",
  "#6D597A",
  "#A23B72",
  "#E0AFA0",
  "#C2A878",
  "#4A5859",
];

function ChooseColor({ onSubmit } : ChooseColorProps) {
  const [colors, setColors] = useState<string[]>([]);
  const [from, setFrom] = useState<string>("#abe2ab");
  const [to, setTo] = useState<string>("#742906");
  const [layers, setLayers] = useState<number>(7);

  const {
    playSubmitSound,
    playChangeColorSound
  } = useContext(SoundsContext);

  const [trails,] = useTrail<{ opacity: number; height: number }>(
    layers,
    (index) => ({
      from: { opacity: 0, height: 0, },
      to: async (next) => {
            const minHeight = 20; // 20%
            const height = Math.sin(Math.PI * index/layers) * 100;
            await next(
              {
                opacity: 1,
                height: Math.max(minHeight, height),
                config: { duration: 250 }
              }
            );
            await next(
              {
                opacity: 1,
                height: 100,
                delay: 200,
              }
            );
          },
      reset: true,
      onStart: () => {
        if(index === 0) {
          playChangeColorSound();
        }
      }
    }),
    [layers]
  );

  useEffect(() => {
    const rgbColors = lerpColors(from, to, layers);
    setColors(rgbColors.map(rgbColor => rgbToHex(rgbColor)));
  }, [from, to, layers]);

  function randomColors() {
    const colorFrom = sample(COLORS) as string;
    const colorTo = sample(COLORS) as string;
    setFrom(colorFrom);
    setTo(colorTo);
  }

  function submit(e: any) {
    e.preventDefault();
    onSubmit(from, to, layers);
    playSubmitSound();
  }

	return (
    <div className="flex flex-col gap-2">
      <p className="self-center text-4xl">Pick two colours</p>
      <Card>
        <div className="flex flex-row gap-1 items-end h-100" style={{minHeight: "50vh"}}>
          {
            trails.map((props, index) => {
              const color = colors[index];

              if(index === 0) {
                return (
                  <ColorCardButton
                    style={{
                      opacity: props.opacity,
                      height: props.height.to(v => v + "%"),
                      background:color,
                      transformOrigin: "50% 100%",
                    }}
                    value={from}
                    key={index}
                    onChange={(newColor: string) => setFrom(newColor)}
                  />
                );
              }

              if(index === (layers - 1) ){
                return (
                  <ColorCardButton
                    style={{
                      opacity: props.opacity,
                      height: props.height.to(v => v + "%"),
                      background:color,
                      transformOrigin: "50% 100%",
                    }}
                    value={to}
                    key={index}
                    onChange={(newColor: string) => setTo(newColor)}
                  />
                );
              }

              return (
                <ColorCard
                  style={{
                    opacity: props.opacity,
                    height: props.height.to(v => v + "%"),
                    background:color,
                    transformOrigin: "50% 100%",
                  }}
                  key={index}
                />
              );
            })
          }
        </div>
      </Card>
      <Card>
        <form
          className="flex lg:flex-row flex-col items-center justify-between gap-5"
          onSubmit={submit}
        >
          <div
            className="flex md:flex-row flex-col md:gap-10 gap-5 items-center justify-between"
          >
            <ColorInput
                label={"Start Color"}
                value={from}
                onChange={(newColor) => setFrom(newColor)}
              />
              <SwitchButton
                onClick={() => {
                  setFrom(to);
                  setTo(from);
                }}
              />
              <ColorInput
                label={"End Color"}
                value={to}
                onChange={(newColor) => setTo(newColor)}
              />
             <button
              className="btn btn-soft btn-secondary"
              onClick={randomColors}
            >
              Random colors
            </button>
          </div>

          <NumberInput
              label="Layers"
              onChange={(newValue) => setLayers(newValue)}
              value={layers}
              min={5}
              max={15}
              size={"input-md"}
            />
          <button
            className="btn btn-lg btn-primary"
            disabled={from === "" || to === ""}
            autoFocus
            type="submit"
          >
            Submit
          </button>
        </form>
      </Card>
    </div>
  );
}

export default ChooseColor;