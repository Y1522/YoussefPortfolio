import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Upgraded true-3D sculptural sci-fi Beary companion matching Robo's violet + cyan aesthetic.
const ContactBear = React.memo(({ socialHover }) => {
  const rootRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const mouthRef = useRef();
  const coreRingRef = useRef();
  const haloRef = useRef();

  const mouseRef = useRef([0, 0]);
  const blinkingRef = useRef(false);
  const socialHoverRef = useRef(socialHover);

  useEffect(() => {
    socialHoverRef.current = socialHover;
  }, [socialHover]);

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (event) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const x = (event.clientX / window.innerWidth) * 2 - 1;
          const y = -((event.clientY / window.innerHeight) * 2 - 1);
          mouseRef.current = [x, y];
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let blinkTimeout;
    const blinkInterval = setInterval(() => {
      blinkingRef.current = true;
      blinkTimeout = setTimeout(() => {
        blinkingRef.current = false;
      }, 160);
    }, 3200);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(blinkInterval);
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, []);

  const mats = useMemo(
    () => ({
      suitPrimary: '#7c4dff',
      suitDeep: '#4a2a9e',
      trim: '#b8c4ea',
      visor: '#070b1a',
      glowCyan: '#00d2ff',
      glowTeal: '#2dd4bf',
      snout: '#cdd7f4',
    }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const [mx, my] = mouseRef.current;
    const covering = socialHoverRef.current;

    // Gentle breathing / hover bob
    if (rootRef.current) {
      rootRef.current.position.y = Math.sin(t * 1.5) * 0.055 - 0.1;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        covering ? Math.sin(t * 3) * 0.06 : mx * 0.18,
        0.06
      );
    }

    // 3D Head tracks cursor (or tilts shyly when covering eyes!)
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        covering ? 0 : mx * 0.42,
        0.08
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        covering ? 0.16 : -my * 0.24,
        0.08
      );
      headRef.current.rotation.z = THREE.MathUtils.lerp(
        headRef.current.rotation.z,
        covering ? Math.sin(t * 4) * 0.05 : -mx * 0.06,
        0.08
      );
    }

    // Blinking / closing eyes
    if (leftEyeRef.current && rightEyeRef.current) {
      const targetY = covering ? 0.1 : blinkingRef.current ? 0.08 : 1;
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, targetY, 0.28);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, targetY, 0.28);
    }

    // Articulated 3D arms swing UP in front of the visor to cover Beary's eyes on social hover
    if (leftArmRef.current && rightArmRef.current) {
      if (covering) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -2.05, 0.14);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.58, 0.14);
        leftArmRef.current.rotation.y = THREE.MathUtils.lerp(leftArmRef.current.rotation.y, 0.35, 0.14);

        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -2.05, 0.14);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.58, 0.14);
        rightArmRef.current.rotation.y = THREE.MathUtils.lerp(rightArmRef.current.rotation.y, -0.35, 0.14);
      } else {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
          leftArmRef.current.rotation.x,
          -0.25 + Math.sin(t * 1.4) * 0.08,
          0.1
        );
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.32, 0.1);
        leftArmRef.current.rotation.y = THREE.MathUtils.lerp(leftArmRef.current.rotation.y, 0.1, 0.1);

        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
          rightArmRef.current.rotation.x,
          -0.55 + Math.sin(t * 2.2) * 0.18,
          0.1
        );
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.42, 0.1);
        rightArmRef.current.rotation.y = THREE.MathUtils.lerp(rightArmRef.current.rotation.y, -0.1, 0.1);
      }
    }

    // Mouth morphs to surprised 'O' when covering eyes
    if (mouthRef.current) {
      mouthRef.current.scale.x = THREE.MathUtils.lerp(mouthRef.current.scale.x, covering ? 0.55 : 1, 0.12);
      mouthRef.current.scale.y = THREE.MathUtils.lerp(mouthRef.current.scale.y, covering ? 2.1 : 1, 0.12);
    }

    // Rotating chest ring & floating base halo
    if (coreRingRef.current) {
      coreRingRef.current.rotation.z = t * 0.9;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.4;
      haloRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.04);
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.1, 0]} scale={1.06}>
      {/* Floating glowing base ring */}
      <mesh ref={haloRef} position={[0, -0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.025, 16, 64]} />
        <meshStandardMaterial
          color={mats.glowCyan}
          emissive={mats.glowCyan}
          emissiveIntensity={1.2}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Rounded 3D Torso */}
      <mesh position={[0, -0.28, 0]} scale={[1, 1.05, 0.88]}>
        <sphereGeometry args={[0.64, 36, 36]} />
        <meshPhysicalMaterial
          color={mats.suitPrimary}
          metalness={0.35}
          roughness={0.28}
          clearcoat={0.75}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Belly armor plate */}
      <mesh position={[0, -0.32, 0.36]} scale={[1, 1.05, 0.45]}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshPhysicalMaterial color={mats.suitDeep} metalness={0.45} roughness={0.32} clearcoat={0.6} />
      </mesh>

      {/* Chest arc-reactor core matching Robo */}
      <group position={[0, -0.2, 0.56]}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.14, 0.06, 28]} />
          <meshStandardMaterial
            color={mats.glowCyan}
            emissive={mats.glowCyan}
            emissiveIntensity={1.5}
          />
        </mesh>
        <mesh ref={coreRingRef} position={[0, 0, 0.02]}>
          <torusGeometry args={[0.18, 0.022, 12, 32]} />
          <meshStandardMaterial
            color={mats.trim}
            metalness={0.85}
            roughness={0.2}
            emissive={mats.glowTeal}
            emissiveIntensity={0.4}
          />
        </mesh>
      </group>

      {/* Collar ring */}
      <mesh position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.38, 0.05, 16, 36]} />
        <meshStandardMaterial color={mats.suitDeep} metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Articulated 3D Left Arm (shoulder pivot) */}
      <group ref={leftArmRef} position={[-0.6, 0.05, 0.05]}>
        <mesh position={[0, -0.26, 0]}>
          <capsuleGeometry args={[0.14, 0.34, 12, 24]} />
          <meshPhysicalMaterial color={mats.suitDeep} metalness={0.35} roughness={0.32} clearcoat={0.6} />
        </mesh>
        {/* Glowing paw pad */}
        <mesh position={[0, -0.46, 0.11]}>
          <sphereGeometry args={[0.085, 20, 20]} />
          <meshStandardMaterial color={mats.glowCyan} emissive={mats.glowCyan} emissiveIntensity={1.1} />
        </mesh>
      </group>

      {/* Articulated 3D Right Arm (shoulder pivot) */}
      <group ref={rightArmRef} position={[0.6, 0.05, 0.05]}>
        <mesh position={[0, -0.26, 0]}>
          <capsuleGeometry args={[0.14, 0.34, 12, 24]} />
          <meshPhysicalMaterial color={mats.suitDeep} metalness={0.35} roughness={0.32} clearcoat={0.6} />
        </mesh>
        <mesh position={[0, -0.46, 0.11]}>
          <sphereGeometry args={[0.085, 20, 20]} />
          <meshStandardMaterial color={mats.glowCyan} emissive={mats.glowCyan} emissiveIntensity={1.1} />
        </mesh>
      </group>

      {/* Seated 3D Feet */}
      <group position={[-0.32, -0.78, 0.25]}>
        <mesh scale={[1, 0.78, 1.25]}>
          <sphereGeometry args={[0.19, 24, 24]} />
          <meshPhysicalMaterial color={mats.suitDeep} metalness={0.35} roughness={0.35} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, -0.02, 0.2]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color={mats.glowCyan} emissive={mats.glowCyan} emissiveIntensity={0.8} />
        </mesh>
      </group>

      <group position={[0.32, -0.78, 0.25]}>
        <mesh scale={[1, 0.78, 1.25]}>
          <sphereGeometry args={[0.19, 24, 24]} />
          <meshPhysicalMaterial color={mats.suitDeep} metalness={0.35} roughness={0.35} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, -0.02, 0.2]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color={mats.glowCyan} emissive={mats.glowCyan} emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* 3D Head Assembly (tracks cursor smoothly) */}
      <group ref={headRef} position={[0, 0.62, 0]}>
        {/* Main head sphere */}
        <mesh scale={[1.08, 0.96, 0.98]}>
          <sphereGeometry args={[0.54, 40, 40]} />
          <meshPhysicalMaterial
            color={mats.suitPrimary}
            metalness={0.32}
            roughness={0.22}
            clearcoat={0.85}
            clearcoatRoughness={0.14}
          />
        </mesh>

        {/* Left 3D Ear */}
        <group position={[-0.4, 0.44, -0.02]} rotation={[0, 0, 0.35]}>
          <mesh scale={[1, 1, 0.72]}>
            <sphereGeometry args={[0.18, 28, 28]} />
            <meshPhysicalMaterial color={mats.suitPrimary} metalness={0.35} roughness={0.28} clearcoat={0.7} />
          </mesh>
          <mesh position={[0, 0, 0.085]}>
            <torusGeometry args={[0.1, 0.026, 12, 24]} />
            <meshStandardMaterial color={mats.glowCyan} emissive={mats.glowCyan} emissiveIntensity={1.1} />
          </mesh>
        </group>

        {/* Right 3D Ear */}
        <group position={[0.4, 0.44, -0.02]} rotation={[0, 0, -0.35]}>
          <mesh scale={[1, 1, 0.72]}>
            <sphereGeometry args={[0.18, 28, 28]} />
            <meshPhysicalMaterial color={mats.suitPrimary} metalness={0.35} roughness={0.28} clearcoat={0.7} />
          </mesh>
          <mesh position={[0, 0, 0.085]}>
            <torusGeometry args={[0.1, 0.026, 12, 24]} />
            <meshStandardMaterial color={mats.glowCyan} emissive={mats.glowCyan} emissiveIntensity={1.1} />
          </mesh>
        </group>

        {/* Curved glossy visor faceplate */}
        <mesh position={[0, 0.04, 0.36]} scale={[1.22, 0.62, 0.56]}>
          <sphereGeometry args={[0.32, 32, 24]} />
          <meshPhysicalMaterial
            color={mats.visor}
            metalness={0.7}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>

        {/* Glowing 3D Left Eye + Specular glint */}
        <group ref={leftEyeRef} position={[-0.17, 0.08, 0.53]}>
          <mesh scale={[1, 1.12, 0.55]}>
            <sphereGeometry args={[0.075, 24, 24]} />
            <meshStandardMaterial
              color={mats.glowCyan}
              emissive={mats.glowCyan}
              emissiveIntensity={1.65}
            />
          </mesh>
          <mesh position={[0.022, 0.026, 0.036]}>
            <sphereGeometry args={[0.02, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Glowing 3D Right Eye + Specular glint */}
        <group ref={rightEyeRef} position={[0.17, 0.08, 0.53]}>
          <mesh scale={[1, 1.12, 0.55]}>
            <sphereGeometry args={[0.075, 24, 24]} />
            <meshStandardMaterial
              color={mats.glowCyan}
              emissive={mats.glowCyan}
              emissiveIntensity={1.65}
            />
          </mesh>
          <mesh position={[0.022, 0.026, 0.036]}>
            <sphereGeometry args={[0.02, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* 3D Snout */}
        <mesh position={[0, -0.14, 0.45]} scale={[1.18, 0.82, 0.72]}>
          <sphereGeometry args={[0.16, 28, 28]} />
          <meshPhysicalMaterial color={mats.snout} metalness={0.15} roughness={0.4} clearcoat={0.5} />
        </mesh>

        {/* Glowing 3D Nose */}
        <mesh position={[0, -0.09, 0.57]} scale={[1.2, 0.8, 0.7]}>
          <sphereGeometry args={[0.055, 20, 20]} />
          <meshStandardMaterial
            color={mats.glowCyan}
            emissive={mats.glowCyan}
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Cute glowing mouth */}
        <mesh ref={mouthRef} position={[0, -0.2, 0.54]}>
          <torusGeometry args={[0.045, 0.012, 10, 20, Math.PI]} />
          <meshStandardMaterial
            color={mats.visor}
            emissive={mats.glowCyan}
            emissiveIntensity={0.4}
          />
        </mesh>
      </group>
    </group>
  );
});

export default ContactBear;
