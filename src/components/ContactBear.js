import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ContactBear = React.memo(({ socialHover }) => {
  const group = useRef();
  const leftEye = useRef();
  const rightEye = useRef();
  const leftPupil = useRef();
  const rightPupil = useRef();
  const leftHand = useRef();
  const rightHand = useRef();
  const mouth = useRef();

  const mousePositionRef = useRef([0, 0]);
  const blinkingRef = useRef(false);
  const expressionRef = useRef('normal');
  const socialHoverRef = useRef(socialHover);

  useEffect(() => {
    socialHoverRef.current = socialHover;
  }, [socialHover]);

  const behaviorTimers = useMemo(() => ({
    blinkInterval: 2800 + Math.random() * 1800,
    expressionInterval: 4200 + Math.random() * 2500,
  }), []);

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (event) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const x = (event.clientX / window.innerWidth) * 2 - 1;
          const y = -((event.clientY / window.innerHeight) * 2 - 1);
          mousePositionRef.current = [x, y];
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
      }, 170);
    }, behaviorTimers.blinkInterval);

    const expressionInterval = setInterval(() => {
      if (!socialHoverRef.current) {
        const expressions = ['normal', 'happy', 'surprised'];
        expressionRef.current = expressions[Math.floor(Math.random() * expressions.length)];
      }
    }, behaviorTimers.expressionInterval);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(blinkInterval);
      clearInterval(expressionInterval);
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, [behaviorTimers]);

  const colors = useMemo(() => ({
    bodyMain: '#915eff',
    bodyOutline: '#5b33b8',
    earInner: '#00abfa',
    eyeWhite: '#f4f6ff',
    pupils: '#00abfa',
    nose: '#00abfa',
    mouth: '#00abfa',
    paws: '#6a3bba',
  }), []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    if (group.current) {
      group.current.position.y = Math.sin(time * 1.4) * 0.045;
    }

    if (leftEye.current && rightEye.current) {
      if (socialHoverRef.current) {
        leftEye.current.scale.y = THREE.MathUtils.lerp(leftEye.current.scale.y, 0.06, 0.25);
        rightEye.current.scale.y = THREE.MathUtils.lerp(rightEye.current.scale.y, 0.06, 0.25);
      } else if (blinkingRef.current) {
        leftEye.current.scale.y = 0.1;
        rightEye.current.scale.y = 0.1;
      } else {
        leftEye.current.scale.y = THREE.MathUtils.lerp(leftEye.current.scale.y, 1, 0.25);
        rightEye.current.scale.y = THREE.MathUtils.lerp(rightEye.current.scale.y, 1, 0.25);
      }

      if (!socialHoverRef.current && !blinkingRef.current && leftPupil.current && rightPupil.current) {
        const [mouseX, mouseY] = mousePositionRef.current;
        const maxPupilMove = 0.025;

        leftPupil.current.position.x = THREE.MathUtils.lerp(leftPupil.current.position.x, mouseX * maxPupilMove, 0.1);
        leftPupil.current.position.y = THREE.MathUtils.lerp(leftPupil.current.position.y, mouseY * maxPupilMove, 0.1);
        rightPupil.current.position.x = THREE.MathUtils.lerp(rightPupil.current.position.x, mouseX * maxPupilMove, 0.1);
        rightPupil.current.position.y = THREE.MathUtils.lerp(rightPupil.current.position.y, mouseY * maxPupilMove, 0.1);

        leftEye.current.rotation.z = THREE.MathUtils.lerp(leftEye.current.rotation.z, -mouseX * 0.08, 0.06);
        rightEye.current.rotation.z = THREE.MathUtils.lerp(rightEye.current.rotation.z, -mouseX * 0.08, 0.06);
      }

      if (leftHand.current && rightHand.current) {
        if (socialHoverRef.current) {
          leftHand.current.position.x = THREE.MathUtils.lerp(leftHand.current.position.x, -0.2, 0.14);
          leftHand.current.position.y = THREE.MathUtils.lerp(leftHand.current.position.y, 0.54, 0.14);
          leftHand.current.position.z = 0.05;
          leftHand.current.rotation.z = THREE.MathUtils.lerp(leftHand.current.rotation.z, -0.45, 0.14);

          rightHand.current.position.x = THREE.MathUtils.lerp(rightHand.current.position.x, 0.2, 0.14);
          rightHand.current.position.y = THREE.MathUtils.lerp(rightHand.current.position.y, 0.54, 0.14);
          rightHand.current.position.z = 0.05;
          rightHand.current.rotation.z = THREE.MathUtils.lerp(rightHand.current.rotation.z, 0.45, 0.14);
        } else {
          leftHand.current.position.x = THREE.MathUtils.lerp(leftHand.current.position.x, -0.52, 0.1);
          leftHand.current.position.y = THREE.MathUtils.lerp(leftHand.current.position.y, -0.28, 0.1);
          leftHand.current.position.z = 0.02;
          leftHand.current.rotation.z = THREE.MathUtils.lerp(leftHand.current.rotation.z, Math.sin(time * 0.9) * 0.12, 0.08);

          rightHand.current.position.x = THREE.MathUtils.lerp(rightHand.current.position.x, 0.52, 0.1);
          rightHand.current.position.y = THREE.MathUtils.lerp(rightHand.current.position.y, -0.28, 0.1);
          rightHand.current.position.z = 0.02;
          rightHand.current.rotation.z = THREE.MathUtils.lerp(rightHand.current.rotation.z, -Math.sin(time * 0.9 + 0.5) * 0.12, 0.08);
        }
      }
    }

    if (mouth.current) {
      if (socialHoverRef.current) {
        mouth.current.scale.y = THREE.MathUtils.lerp(mouth.current.scale.y, 2.2, 0.1);
        mouth.current.scale.x = THREE.MathUtils.lerp(mouth.current.scale.x, 0.72, 0.1);
      } else if (expressionRef.current === 'happy') {
        mouth.current.scale.y = THREE.MathUtils.lerp(mouth.current.scale.y, 0.55, 0.08);
        mouth.current.scale.x = THREE.MathUtils.lerp(mouth.current.scale.x, 1.45, 0.08);
      } else if (expressionRef.current === 'surprised') {
        mouth.current.scale.y = THREE.MathUtils.lerp(mouth.current.scale.y, 1.85, 0.08);
        mouth.current.scale.x = THREE.MathUtils.lerp(mouth.current.scale.x, 0.85, 0.08);
      } else {
        mouth.current.scale.y = THREE.MathUtils.lerp(mouth.current.scale.y, 1, 0.08);
        mouth.current.scale.x = THREE.MathUtils.lerp(mouth.current.scale.x, 1, 0.08);
      }
    }
  });

  const bearBody = useMemo(() => (
    <>
      <mesh position={[0, -0.2, 0]}>
        <circleGeometry args={[0.7, 32]} />
        <meshStandardMaterial color={colors.bodyMain} metalness={0.5} roughness={0.35} emissive={colors.bodyMain} emissiveIntensity={0.14} />
      </mesh>
      <mesh position={[0, -0.2, -0.01]}>
        <ringGeometry args={[0.69, 0.74, 32]} />
        <meshBasicMaterial color={colors.bodyOutline} />
      </mesh>

      <mesh position={[0, 0.5, 0]}>
        <circleGeometry args={[0.5, 32]} />
        <meshStandardMaterial color={colors.bodyMain} metalness={0.5} roughness={0.35} emissive={colors.bodyMain} emissiveIntensity={0.14} />
      </mesh>
      <mesh position={[0, 0.5, -0.01]}>
        <ringGeometry args={[0.49, 0.54, 32]} />
        <meshBasicMaterial color={colors.bodyOutline} />
      </mesh>

      <mesh position={[-0.35, 0.9, -0.02]}>
        <circleGeometry args={[0.16, 32]} />
        <meshStandardMaterial color={colors.bodyMain} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0.35, 0.9, -0.02]}>
        <circleGeometry args={[0.16, 32]} />
        <meshStandardMaterial color={colors.bodyMain} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[-0.35, 0.9, -0.03]}>
        <ringGeometry args={[0.15, 0.19, 32]} />
        <meshBasicMaterial color={colors.bodyOutline} />
      </mesh>
      <mesh position={[0.35, 0.9, -0.03]}>
        <ringGeometry args={[0.15, 0.19, 32]} />
        <meshBasicMaterial color={colors.bodyOutline} />
      </mesh>
      <mesh position={[-0.35, 0.9, -0.01]}>
        <circleGeometry args={[0.095, 32]} />
        <meshStandardMaterial color={colors.earInner} emissive={colors.earInner} emissiveIntensity={0.55} />
      </mesh>
      <mesh position={[0.35, 0.9, -0.01]}>
        <circleGeometry args={[0.095, 32]} />
        <meshStandardMaterial color={colors.earInner} emissive={colors.earInner} emissiveIntensity={0.55} />
      </mesh>

      <mesh position={[0, 0.4, 0.01]}>
        <circleGeometry args={[0.18, 32]} />
        <meshStandardMaterial color="#b9c7eb" metalness={0.35} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <ringGeometry args={[0.17, 0.2, 32]} />
        <meshBasicMaterial color={colors.bodyOutline} />
      </mesh>
      <mesh position={[0, 0.4, 0.02]}>
        <circleGeometry args={[0.07, 32]} />
        <meshStandardMaterial color={colors.nose} emissive={colors.nose} emissiveIntensity={0.65} />
      </mesh>

      <mesh position={[-0.25, -0.75, 0]}>
        <circleGeometry args={[0.15, 32]} />
        <meshStandardMaterial color={colors.paws} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0.25, -0.75, 0]}>
        <circleGeometry args={[0.15, 32]} />
        <meshStandardMaterial color={colors.paws} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[-0.25, -0.75, -0.01]}>
        <ringGeometry args={[0.14, 0.18, 32]} />
        <meshBasicMaterial color={colors.bodyOutline} />
      </mesh>
      <mesh position={[0.25, -0.75, -0.01]}>
        <ringGeometry args={[0.14, 0.18, 32]} />
        <meshBasicMaterial color={colors.bodyOutline} />
      </mesh>
    </>
  ), [colors]);

  const dynamicParts = useMemo(() => (
    <>
      <group ref={leftEye} position={[-0.18, 0.56, 0.015]}>
        <mesh>
          <circleGeometry args={[0.09, 32]} />
          <meshBasicMaterial color={colors.bodyOutline} />
        </mesh>
        <mesh position={[0, 0, 0.008]}>
          <circleGeometry args={[0.072, 32]} />
          <meshStandardMaterial color={colors.eyeWhite} emissive={colors.eyeWhite} emissiveIntensity={0.25} />
        </mesh>
        <mesh ref={leftPupil} position={[0, 0, 0.018]}>
          <circleGeometry args={[0.04, 32]} />
          <meshStandardMaterial color={colors.pupils} emissive={colors.pupils} emissiveIntensity={0.9} />
        </mesh>
      </group>

      <group ref={rightEye} position={[0.18, 0.56, 0.015]}>
        <mesh>
          <circleGeometry args={[0.09, 32]} />
          <meshBasicMaterial color={colors.bodyOutline} />
        </mesh>
        <mesh position={[0, 0, 0.008]}>
          <circleGeometry args={[0.072, 32]} />
          <meshStandardMaterial color={colors.eyeWhite} emissive={colors.eyeWhite} emissiveIntensity={0.25} />
        </mesh>
        <mesh ref={rightPupil} position={[0, 0, 0.018]}>
          <circleGeometry args={[0.04, 32]} />
          <meshStandardMaterial color={colors.pupils} emissive={colors.pupils} emissiveIntensity={0.9} />
        </mesh>
      </group>

      <mesh ref={mouth} position={[0, 0.28, 0.02]}>
        <planeGeometry args={[0.15, 0.045]} />
        <meshBasicMaterial color={colors.mouth} />
      </mesh>

      <group ref={leftHand} position={[-0.52, -0.28, 0.02]}>
        <mesh>
          <circleGeometry args={[0.16, 32]} />
          <meshStandardMaterial color={colors.paws} metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, -0.01]}>
          <ringGeometry args={[0.15, 0.19, 32]} />
          <meshBasicMaterial color={colors.bodyOutline} />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.06, 24]} />
          <meshBasicMaterial color={colors.earInner} />
        </mesh>
      </group>

      <group ref={rightHand} position={[0.52, -0.28, 0.02]}>
        <mesh>
          <circleGeometry args={[0.16, 32]} />
          <meshStandardMaterial color={colors.paws} metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, -0.01]}>
          <ringGeometry args={[0.15, 0.19, 32]} />
          <meshBasicMaterial color={colors.bodyOutline} />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.06, 24]} />
          <meshBasicMaterial color={colors.earInner} />
        </mesh>
      </group>
    </>
  ), [colors]);

  return (
    <group ref={group} position={[0, -0.05, 0]} scale={1}>
      {bearBody}
      {dynamicParts}
      <pointLight position={[0, 0, 1.4]} intensity={0.6} color={colors.earInner} distance={4} />
    </group>
  );
});

export default ContactBear;
