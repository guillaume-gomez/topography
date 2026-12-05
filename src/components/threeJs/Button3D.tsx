import { useState, type ReactElement } from "react";
import { useThree } from '@react-three/fiber';
import { RoundedBox, Center } from '@react-three/drei';
import { useSpring, animated, useSpringRef } from '@react-spring/three';

export interface Button3DProps {
	width: number;
	height: number;
	depth: number;
	position: [number, number, number];
	children?: ReactElement;
	onClick?: () => void;
	onDoubleClick?: () => void;
}

const AnimatedRoundedBox = animated(RoundedBox);

function Button3D({
	width,
	height,
	depth,
	position,
	onClick,
	onDoubleClick,
	children
}: Button3DProps) {
	const [hovered, setHovered] = useState<boolean>(false);
	const controls = useThree((state) => state.controls);

	const springMaterial = useSpring({
    color: hovered ? "#222" : "#000",
    config: { duration: 200 }
  });

  const [springRoundedBox, api] = useSpring(() => ({
	z: position[2],
	config: { duration: 100 },
	}));

	function handleClick() {
	api.start({
		to: [
		{ z: position[2] - depth * 0.3 }, // enfoncement
		{ z: position[2] },               // retour
		],
	});
	onClick?.();
	}

	return (
		<AnimatedRoundedBox
			args={[width, height, depth]}
			radius={Math.min(height, depth) * 0.15}
			smoothness={4}
			position-x={position[0]}
			position-y={position[2]}
			position-z={springRoundedBox.z}
			onPointerOver={(e) => setHovered(true)}
			onPointerOut={(e) => setHovered(false)}
			onDoubleClick={onDoubleClick}
			onClick={handleClick}
			castShadow
			receiveShadow
		>
    	<animated.meshStandardMaterial
    		color={springMaterial.color}
    		roughness={1}
    		metalness={0}
    	/>
    	<Center disableZ>
    		{children}
    	</Center>

    </AnimatedRoundedBox>
	);
}

export default Button3D;