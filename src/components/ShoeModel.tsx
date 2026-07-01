'use client';

import { useGLTF, useAnimations } from '@react-three/drei';
import { useRef, useEffect } from 'react';
import { Group, MeshStandardMaterial } from 'three';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export function ShoeModel(props: any) {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF('/models/dc_nyjah_hq.glb');
  const { actions } = useAnimations(animations, group);

  // Apply premium materials to the shoe
  useEffect(() => {
    scene.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        // Make materials look more like premium dark leather and less like shiny plastic
        if (child.material instanceof MeshStandardMaterial) {
          child.material.envMapIntensity = 0.5; // Significantly reduce environment reflections
          child.material.roughness = Math.max(0.6, child.material.roughness); // Ensure it's not too smooth/shiny
          child.material.needsUpdate = true;
        }
      }
    });
  }, [scene]);

  useGSAP(() => {
    if (!group.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#main-scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5, // 1.5 seconds of smoothing for ultra-fluid movement
      }
    });

    // Set initial HERO state (heel up, toe down, sideways tilt, LARGER scale)
    gsap.set(group.current.position, { x: 0, y: -0.5, z: 0 });
    gsap.set(group.current.rotation, { x: 0.5, y: -0.6, z: 0.3 });
    gsap.set(group.current.scale, { x: 1.4, y: 1.4, z: 1.4 });

    // 0 -> 1: Hero to Origin (Text left, Shoe right, shrink to normal size)
    tl.to(group.current.position, { x: 2.5, y: -0.5, z: 1, duration: 1, ease: "power2.inOut" }, 0)
      .to(group.current.rotation, { x: 0.2, y: -Math.PI / 4, z: -0.1, duration: 1, ease: "power2.inOut" }, 0)
      .to(group.current.scale, { x: 1, y: 1, z: 1, duration: 1, ease: "power2.inOut" }, 0);

    // 1 -> 2: Origin to Materials (Text right, Shoe left)
    tl.to(group.current.position, { x: -2.5, y: -0.5, z: 1, duration: 1, ease: "power2.inOut" }, 1)
      .to(group.current.rotation, { x: 0.1, y: Math.PI / 4, z: 0.1, duration: 1, ease: "power2.inOut" }, 1);

    // 2 -> 3: Materials to Tech (Text bottom, Shoe top center)
    tl.to(group.current.position, { x: 0, y: 0.8, z: 2, duration: 1, ease: "power2.inOut" }, 2)
      .to(group.current.rotation, { x: 0.4, y: -Math.PI / 1.5, z: 0, duration: 1, ease: "power2.inOut" }, 2);

    // 3 -> 4: Tech to Glow (Text center, Shoe center)
    tl.to(group.current.position, { x: 0, y: -0.5, z: 1, duration: 1, ease: "power2.inOut" }, 3)
      .to(group.current.rotation, { x: 0, y: Math.PI * 2, z: 0, duration: 1, ease: "power2.inOut" }, 3);

    // 4 -> 5: Glow to 360 Interaction
    tl.to(group.current.position, { x: 0, y: 0, z: 0, duration: 1, ease: "power2.inOut" }, 4)
      .to(group.current.rotation, { x: 0, y: Math.PI * 2.5, z: 0, duration: 1, ease: "power2.inOut" }, 4);

    // 5 -> 7: Hidden behind Specs & FAQ (Slow continuous spin)
    tl.to(group.current.rotation, { y: Math.PI * 4, duration: 2, ease: "none" }, 5);

    // 7 -> 8: FAQ to CTA (Reveal shoe on its side profile behind text)
    tl.to(group.current.position, { x: 0, y: 0.2, z: 2, duration: 1, ease: "power2.inOut" }, 7)
      .to(group.current.rotation, { x: 0.1, y: Math.PI * 4, z: 0, duration: 1, ease: "power2.inOut" }, 7);
    
    // 8 -> 9: Footer padding
    tl.to({}, { duration: 1 }, 8);
  }, { dependencies: [], revertOnUpdate: true });

  // Subtle floating animation
  useFrame((state) => {
    if (group.current) {
      // Add slight continuous floating to Y position
      const t = state.clock.getElapsedTime();
      group.current.position.y += Math.sin(t * 1.5) * 0.001;
    }
  });

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload('/models/dc_nyjah_hq.glb');
