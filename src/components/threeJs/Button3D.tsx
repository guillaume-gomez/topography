import { useState, type ReactElement } from "react";
import { useThree } from '@react-three/fiber';
import { RoundedBox, Center } from '@react-three/drei';
import { useSpring, animated } from '@react-spring/three';

export interface Button3DProps {
	width: number;
	height: number;
	depth: number;
	position: [number, number, number];
	children?: ReactElement;
	onClick?: () => void;
	onDoubleClick?: () => void;
}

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
	
	const spring = useSpring({
    color: hovered ? "#222" : "#000",
    config: { duration: 200 }
  });

	return (
		<RoundedBox 
			args={[width, height, depth]}
			radius={Math.min(height, depth) * 0.15}
			smoothness={4}
			position={position}
  		onPointerOver={(e) => setHovered(true)}
  		onPointerOut={(e) => setHovered(false)}
  		onDoubleClick={onDoubleClick}
  		onClick={onClick}
  		castShadow
      receiveShadow
		>
    	<animated.meshStandardMaterial
    		color={spring.color}
    		roughness={1} 
    		metalness={0}
    	/>
    	<Center disableZ>
    		{children}
    	</Center>
    	
    </RoundedBox>
	);
}

export default Button3D;