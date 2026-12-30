import { type ReactNode } from "react";
import { Html } from '@react-three/drei';

interface HtmlFormProps {
  position: [number, number, number];
  opened: boolean;
  onClose: () => void;
  children: ReactNode;
}

function HtmlForm({ position, opened, children, onClose } : HtmlFormProps) {
  return (
      <Html
        occlude
        onPointerMissed={onClose}
        style={{
          transition: 'all 0.5s',
          opacity: opened ? 1 : 0,
          transform: `scale(${opened ? 1 : 0.5})`
        }}
        scale={20}
        rotation={[0, 0, 0]}
        position={position}
        transform
        center
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
          >
            {children}
          </div>
      </Html>
  );
}

export default HtmlForm;