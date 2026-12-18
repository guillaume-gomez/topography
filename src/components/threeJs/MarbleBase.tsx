import { useLoader, useThree } from '@react-three/fiber';
import { TextureLoader } from "three";
import useDayNightMaterial from "../../hooks/useDayNightMaterial";
import TextLabel from "./TextLabel";
import Print3DButton from "./UI/Print3DButton";
import MapScaleHandler from "./UI/MapScaleHandler";

interface Props {
  position: [number, number, number];
  size: [number, number, number];
  text: string;
}

function MarbleBase({position , size, text} : Props) {
	const [normalMap, aoMap, map] = useLoader(TextureLoader, [
    `textures/stringy-marble-unity/stringy_marble_Normal-ogl.webp`,
    `textures/stringy-marble-unity/stringy_marble_ao.webp`,
    `textures/stringy-marble-unity/stringy_marble_albedo.webp`,
  ]);

  const { material } = useDayNightMaterial({ normalMap, aoMap, map });

  const controls = useThree((state) => state.controls)

  const handleClick = () => {
    // API de camera-controls
    //controls?.setLookAt(5, 3, 5, 0, 0, 0, true) // true = transition animée
  }

	return (
		<group position={position}>
		  <mesh
		  	material={material}
		  	castShadow
		  	receiveShadow
		  	/*onDoubleClick={handleClick}*/
		  >
				<boxGeometry args={size} />	
			</mesh>
		  <TextLabel
			  text={text}
		    width={200}
			  height={50}
			  fontSize={48}
			  //backgroundColor="blue"
		    color="#000000"
		    anchor="bottom-right"
		    rotation={[-Math.PI / 2, 0, 0]}
		    position={[size[0]/2 - 20, size[1]/2 + 1, size[2]/2 - 10]}
		  />
		  <MapScaleHandler
		  	position={[125 - size[0]/2, size[1]/2 + 1, size[2]/2 - 35]}
		  />

		  <Print3DButton
	      position={[-size[0]/2 + 60, 0, size[2]/2]}
			/>
		</group>
	);
}

export default MarbleBase;