import { useEffect, useContext, useMemo, type CSSProperties } from 'react';
import { SettingsContext } from "./context/SettingsContextWrapper";
import { RendererContext } from "./context/RendererContextWrapper";
import { SceneContext } from "./context/SceneContextWrapper";
import { animated, easings, useTransition, type AnimatedProps } from '@react-spring/web';
import ColorBlobInput from "./components/ColorBlobInput";
import ChooseColor from "./ChooseColor";
import ThreejsRenderer from './components/threeJs/ThreeJsRenderer';
import useTopographies from "./hooks/useTopographies";
import ProgressButton from "./components/ProgressButton";
import useTopography from "./hooks/useTopography";
import useGrid from "./hooks/useGrid";
import useExportShapes from "./hooks/useExportShapes";
import ToggleSoundButton from "./components/ToggleSoundButton";
import ToggleDayButton from "./components/ToggleDayButton";
import Card from "./components/Card";
import ParallaxTilt from "./components/ParallaxTilt";

type AnimationProps = AnimatedProps<CSSProperties>;

const BASE_TERRAIN = 500;

function App() {
  const {
    numberOfLayers,
    setColorFrom,
    setColorTo,
    setNumberOfLayers,
    colorFrom,
    colorTo,
  } = useContext(SettingsContext);
  const {
    isLight,
    setAnimationState,
    enableBloom,
    setEnableBloom,
    hasSingleTopograhy
  } = useContext(RendererContext);
  const {
    setSceneName,
    isColorChoose,
    isIntro,
    is3DScene,
  } = useContext(SceneContext);

  const { grid, createGrid } = useGrid({filepath: "auvergne.json", typeOfFile: "real-data" });

  const { generate: generateTopographies, shapes: shapesTopographies } = useTopographies({
    numberOfLayers,
    fromToColors: [colorFrom, colorTo]
  });

  const { generate: generateTopography, shapes: shapesTopography } = useTopography({
    width: BASE_TERRAIN,
    height: BASE_TERRAIN,
    numberOfLayers,
    fromToColors: [colorFrom, colorTo]
  });

  const print = useExportShapes({width: BASE_TERRAIN, height: BASE_TERRAIN});

  useEffect(() => {
    setSceneName("intro")
  }, []);

  useEffect(() => {
    onGenerate();
  }, [colorFrom, colorTo])

  const shapes = useMemo(() => hasSingleTopograhy ? shapesTopography : shapesTopographies,
    [hasSingleTopograhy, shapesTopography, shapesTopographies]
  );

  const marbleText = useMemo(() => hasSingleTopograhy ? 'Guillaume Gomez' : grid.gridName,
    [hasSingleTopograhy, grid]
  )

  const { widthTerrain, heightTerrain } = useMemo(() => {
    if(hasSingleTopograhy) {
      return { widthTerrain: BASE_TERRAIN, heightTerrain: BASE_TERRAIN };
    } else {
      const ratio = parseFloat((grid.gridWidth/grid.gridHeight).toFixed(2));
      return { widthTerrain: BASE_TERRAIN * ratio, heightTerrain: BASE_TERRAIN };
    }
  }, [grid, hasSingleTopograhy]);

  const transitionIntroProps  = useTransition(
      isIntro() ? [1] : [],
      {
        from: { position: "relative", top: "-100%", display: "flex" },
        enter: { position: "relative", top: "0%", display: "flex" },
        leave: { position: "relative", top: "-100%", display: "flex" },
        config: { duration: 500, easing: easings.easeInBack },
      }
  );

  const transitionChooseColorProps  = useTransition(
      isColorChoose() ? [2] : [],
      {
        from: { position: "relative", top: "-100%", display: "block" },
        enter: { position: "relative", top: "0%", display: "block" },
        leave: { position: "relative", top: "-100%", display: "block" },
        config: { duration: 500, easing: easings.easeInBack },
      }
  );

  const transitionThreeJsRendererProps  = useTransition(
      is3DScene() ? [3] : [],
      {
        from: { position: "relative", opacity: 0.3, top: "-100%", display: "none" },
        enter: { position: "relative", opacity: 1, top: "0%", display: "block" },
        config: { duration: 500, easing: easings.easeOutBack  },
      }
  );

  async function onGenerate() {
    if(hasSingleTopograhy) {
      generateTopography();
    } else {
      const newGrid = await createGrid();
      generateTopographies(newGrid);
    }
    setAnimationState("started")
  }

  return (
    <>
      <div className="
        absolute -z-10 inset-0 h-full w-full
        bg-[linear-gradient(to_right,#73737320_1px,#03030349_1px),linear-gradient(to_bottom,#73737320_1px,#03030349_1px)]
        bg-[size:30px_30px]"
      />
      <div className="w-full h-screen md:p-5 p-2 flex flex-col">
        {
          transitionIntroProps(style => (
            <animated.div className="w-full h-full p-5 flex flex-col items-center justify-center overflow-hidden" style={style as AnimationProps}>
              <ParallaxTilt/>
            </animated.div>
          ))
        }
        {
          transitionChooseColorProps(style => (
            <animated.div
            className="w-full h-screen"
            style={style as AnimationProps}
            >
              <ChooseColor onSubmit={(colorFrom, colorTo, layers) => {
                // Handle the color submission
                setColorFrom(colorFrom);
                setColorTo(colorTo);
                setNumberOfLayers(layers);

                setSceneName("3d-scene");
              }} />
            </animated.div>
          ))
        }
        {
          transitionThreeJsRendererProps(style => (
            <animated.div
              className="w-full h-screen"
              style={style as AnimationProps}
            >
              <ToggleSoundButton />
              <Card kustomClass="absolute left-2 lg:left-5  top-2 lg:top-5 z-10 opacity-70">
                <div className="flex flex-row gap-3 items-center">
                  <ToggleDayButton />
                  <div className="flex flex-col gap-1">
                    <span>Bloom</span>
                    <div className="tooltip" data-tip={isLight ? "Bloom only works on night mode" : ""}>
                      <input
                        disabled={isLight}
                        className="toggle toggle-secondary"
                        type="checkbox"
                        onChange={() => setEnableBloom(!enableBloom)}
                        checked={enableBloom}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-1">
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
                <ProgressButton
                  label="Generate"
                  onClick={() => {
                      onGenerate();
                    }
                  }
                />
                <button  className="btn btn-accent" onClick={() => print(shapes)}>Print ma belle</button>
              </Card>
              <ThreejsRenderer
                marbleText={marbleText}
                shapes={shapes}
                widthTerrain={widthTerrain}
                heightTerrain={heightTerrain}
              />
            </animated.div>
          ))
        }
      </div>
    </>
  )
}

export default App
