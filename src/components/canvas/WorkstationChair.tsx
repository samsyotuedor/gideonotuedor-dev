import { useEffect, useMemo } from "react";
import * as THREE from "three";

interface WorkstationChairProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  isLight?: boolean;
}

/**
 * Detailed procedural ergonomic/gaming desk chair built from composite
 * beveled ExtrudeGeometry, TubeGeometry, and PBR materials.
 * Origin is bottom-center (wheels rest flush at local y = 0).
 */
export function WorkstationChair({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  isLight = false,
}: WorkstationChairProps) {
  const geometries = useMemo(() => {
    // Contoured seat cushion profile (X = width, Y = depth -> rotated flat)
    const seatShape = new THREE.Shape();
    const sw = 0.72; // half width
    const sd = 0.68; // half depth
    seatShape.moveTo(-sw + 0.16, -sd);
    seatShape.lineTo(sw - 0.16, -sd);
    seatShape.quadraticCurveTo(sw, -sd, sw, -sd + 0.18);
    seatShape.lineTo(sw - 0.04, sd - 0.22);
    seatShape.quadraticCurveTo(sw - 0.06, sd, sw - 0.26, sd);
    seatShape.lineTo(-sw + 0.26, sd);
    seatShape.quadraticCurveTo(-sw + 0.06, sd, -sw + 0.04, sd - 0.22);
    seatShape.lineTo(-sw, -sd + 0.18);
    seatShape.quadraticCurveTo(-sw, -sd, -sw + 0.16, -sd);

    const seatGeo = new THREE.ExtrudeGeometry(seatShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.075,
      bevelSize: 0.065,
      bevelSegments: 5,
      curveSegments: 16,
    });
    seatGeo.rotateX(Math.PI / 2);
    seatGeo.center();

    // Contoured ergonomic high-back silhouette (X = width, Y = height = 2.04)
    const backShape = new THREE.Shape();
    backShape.moveTo(-0.56, 0);
    backShape.lineTo(0.56, 0);
    backShape.quadraticCurveTo(0.67, 0.3, 0.63, 0.8);
    backShape.quadraticCurveTo(0.72, 1.32, 0.65, 1.72);
    backShape.quadraticCurveTo(0.58, 2.0, 0.36, 2.04);
    backShape.lineTo(-0.36, 2.04);
    backShape.quadraticCurveTo(-0.58, 2.0, -0.65, 1.72);
    backShape.quadraticCurveTo(-0.72, 1.32, -0.63, 0.8);
    backShape.quadraticCurveTo(-0.67, 0.3, -0.56, 0);

    const backGeo = new THREE.ExtrudeGeometry(backShape, {
      depth: 0.13,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.055,
      bevelSegments: 5,
      curveSegments: 18,
    });
    backGeo.translate(0, -1.02, -0.065);

    // Subtle inner backrest cushion pad matching taller silhouette
    const innerPadShape = new THREE.Shape();
    innerPadShape.moveTo(-0.36, 0.14);
    innerPadShape.lineTo(0.36, 0.14);
    innerPadShape.quadraticCurveTo(0.43, 0.82, 0.34, 1.78);
    innerPadShape.quadraticCurveTo(0, 1.85, -0.34, 1.78);
    innerPadShape.quadraticCurveTo(-0.43, 0.82, -0.36, 0.14);

    const innerPadGeo = new THREE.ExtrudeGeometry(innerPadShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 14,
    });
    innerPadGeo.translate(0, -1.02, 0.045);

    // Curved spine bracket linking under-seat mechanism to taller backrest
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.24, -0.15),
      new THREE.Vector3(0, 1.26, -0.68),
      new THREE.Vector3(0, 1.54, -0.88),
      new THREE.Vector3(0, 2.15, -0.92),
      new THREE.Vector3(0, 2.52, -0.86),
    ]);
    const spineGeo = new THREE.TubeGeometry(spineCurve, 24, 0.075, 12, false);

    // Rounded contoured armrest pad
    const armShape = new THREE.Shape();
    armShape.moveTo(-0.11, -0.34);
    armShape.lineTo(0.11, -0.34);
    armShape.quadraticCurveTo(0.15, -0.34, 0.15, -0.26);
    armShape.lineTo(0.15, 0.26);
    armShape.quadraticCurveTo(0.15, 0.34, 0.11, 0.34);
    armShape.lineTo(-0.11, 0.34);
    armShape.quadraticCurveTo(-0.15, 0.34, -0.15, 0.26);
    armShape.lineTo(-0.15, -0.26);
    armShape.quadraticCurveTo(-0.15, -0.34, -0.11, -0.34);

    const armPadGeo = new THREE.ExtrudeGeometry(armShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 4,
      curveSegments: 12,
    });
    armPadGeo.rotateX(Math.PI / 2);
    armPadGeo.center();

    // Soft sculpted lumbar cushion
    const lumbarShape = new THREE.Shape();
    lumbarShape.moveTo(-0.34, -0.14);
    lumbarShape.lineTo(0.34, -0.14);
    lumbarShape.quadraticCurveTo(0.42, 0, 0.34, 0.14);
    lumbarShape.lineTo(-0.34, 0.14);
    lumbarShape.quadraticCurveTo(-0.42, 0, -0.34, -0.14);

    const lumbarGeo = new THREE.ExtrudeGeometry(lumbarShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 12,
    });
    lumbarGeo.center();

    // Contoured headrest pillow
    const headrestShape = new THREE.Shape();
    headrestShape.moveTo(-0.28, -0.14);
    headrestShape.lineTo(0.28, -0.14);
    headrestShape.quadraticCurveTo(0.38, 0, 0.28, 0.14);
    headrestShape.lineTo(-0.28, 0.14);
    headrestShape.quadraticCurveTo(-0.38, 0, -0.28, -0.14);

    const headrestGeo = new THREE.ExtrudeGeometry(headrestShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.035,
      bevelSegments: 4,
      curveSegments: 14,
    });
    headrestGeo.center();

    // Tapered 5-star base leg
    const legShape = new THREE.Shape();
    legShape.moveTo(-0.085, 0);
    legShape.lineTo(0.085, 0);
    legShape.lineTo(0.045, 0.96);
    legShape.lineTo(-0.045, 0.96);
    legShape.closePath();

    const starLegGeo = new THREE.ExtrudeGeometry(legShape, {
      depth: 0.065,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 3,
    });
    starLegGeo.rotateX(-Math.PI / 2);

    return {
      seatGeo,
      backGeo,
      innerPadGeo,
      spineGeo,
      armPadGeo,
      lumbarGeo,
      headrestGeo,
      starLegGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const materials = useMemo(() => {
    const leatherColor = isLight ? "#242b38" : "#2b3446";
    const insertColor = isLight ? "#1b222e" : "#202838";
    const frameColor = isLight ? "#364152" : "#3a4559";

    return {
      leather: new THREE.MeshPhysicalMaterial({
        color: leatherColor,
        roughness: 0.56,
        metalness: 0.06,
        sheen: 0.45,
        sheenRoughness: 0.65,
        sheenColor: new THREE.Color("#60a5fa"),
      }),
      insert: new THREE.MeshStandardMaterial({
        color: insertColor,
        roughness: 0.78,
        metalness: 0.04,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: "#2f8cf5",
        roughness: 0.34,
        metalness: 0.25,
        emissive: isLight ? "#000000" : "#1d4ed8",
        emissiveIntensity: isLight ? 0 : 0.28,
      }),
      chrome: new THREE.MeshStandardMaterial({
        color: isLight ? "#cbd5e1" : "#cfd8e3",
        roughness: 0.18,
        metalness: 0.92,
      }),
      darkMetal: new THREE.MeshStandardMaterial({
        color: frameColor,
        roughness: 0.36,
        metalness: 0.78,
      }),
      rubber: new THREE.MeshStandardMaterial({
        color: "#151922",
        roughness: 0.88,
        metalness: 0.05,
      }),
    };
  }, [isLight]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  const starAngles = [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5);

  return (
    <group position={position} rotation={rotation} scale={scale} name="workstation_chair">
      {/* 5-star brushed steel base + dual-wheel casters flush at y = 0 */}
      <group position={[0, 0, 0]}>
        {/* Central hub cylinder */}
        <mesh position={[0, 0.31, 0]} material={materials.chrome} castShadow receiveShadow>
          <cylinderGeometry args={[0.16, 0.18, 0.22, 24]} />
        </mesh>

        {starAngles.map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            {/* Splayed leg arm slanting downward into caster fork */}
            <mesh
              geometry={geometries.starLegGeo}
              position={[0, 0.31, 0.04]}
              rotation={[-0.14, Math.PI, 0]}
              material={materials.chrome}
              castShadow
              receiveShadow
            />

            {/* Caster fork stem */}
            <mesh
              position={[0, 0.16, 0.92]}
              material={materials.darkMetal}
              castShadow
            >
              <cylinderGeometry args={[0.032, 0.036, 0.14, 12]} />
            </mesh>

            {/* Dual caster wheel assembly (bottom at y = 0.0) */}
            <group position={[0, 0.095, 0.95]}>
              {/* Left wheel */}
              <mesh
                position={[-0.045, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                material={materials.rubber}
                castShadow
              >
                <cylinderGeometry args={[0.095, 0.095, 0.04, 18]} />
              </mesh>
              {/* Right wheel */}
              <mesh
                position={[0.045, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                material={materials.rubber}
                castShadow
              >
                <cylinderGeometry args={[0.095, 0.095, 0.04, 18]} />
              </mesh>
              {/* Hub axle cap */}
              <mesh
                rotation={[0, 0, Math.PI / 2]}
                material={materials.chrome}
              >
                <cylinderGeometry args={[0.04, 0.04, 0.14, 12]} />
              </mesh>
            </group>
          </group>
        ))}
      </group>

      {/* Pneumatic gas lift cylinder & telescoping shroud */}
      <mesh position={[0, 0.62, 0]} material={materials.darkMetal} castShadow>
        <cylinderGeometry args={[0.095, 0.11, 0.56, 20]} />
      </mesh>
      <mesh position={[0, 0.98, 0]} material={materials.chrome} castShadow>
        <cylinderGeometry args={[0.068, 0.068, 0.44, 20]} />
      </mesh>

      {/* Under-seat tilt control plate + height lever */}
      <mesh position={[0, 1.24, -0.02]} material={materials.darkMetal} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.12, 0.52]} />
      </mesh>
      <group position={[0.38, 1.22, 0.06]} rotation={[0, 0, -0.18]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={materials.chrome}>
          <cylinderGeometry args={[0.022, 0.022, 0.36, 10]} />
        </mesh>
        <mesh position={[0.2, 0, 0]} material={materials.rubber}>
          <boxGeometry args={[0.14, 0.032, 0.085]} />
        </mesh>
      </group>

      {/* Contoured seat cushion */}
      <group position={[0, 1.4, 0.05]} rotation={[0.03, 0, 0]}>
        <mesh
          geometry={geometries.seatGeo}
          material={materials.leather}
          castShadow
          receiveShadow
        />
        {/* Side bolster accent piping */}
        <mesh position={[-0.77, 0.06, -0.02]} material={materials.accent}>
          <boxGeometry args={[0.055, 0.06, 1.12]} />
        </mesh>
        <mesh position={[0.77, 0.06, -0.02]} material={materials.accent}>
          <boxGeometry args={[0.055, 0.06, 1.12]} />
        </mesh>
        {/* Front lip subtle cushion accent */}
        <mesh position={[0, -0.02, 0.72]} rotation={[0, 0, Math.PI / 2]} material={materials.accent}>
          <capsuleGeometry args={[0.028, 0.78, 6, 12]} />
        </mesh>
      </group>

      {/* Adjustable T-shaped armrests raised near tabletop elbow height */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 0.86, 1.26, 0.02]}>
          {/* Horizontal under-seat bracket */}
          <mesh
            position={[-side * 0.2, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={materials.darkMetal}
            castShadow
          >
            <boxGeometry args={[0.075, 0.42, 0.14]} />
          </mesh>
          {/* Vertical stanchion */}
          <mesh position={[0, 0.44, 0]} material={materials.darkMetal} castShadow>
            <boxGeometry args={[0.085, 0.9, 0.12]} />
          </mesh>
          {/* Chrome slider sleeve */}
          <mesh position={[0, 0.76, 0]} material={materials.chrome}>
            <boxGeometry args={[0.092, 0.2, 0.128]} />
          </mesh>
          {/* Soft-touch sculpted arm pad */}
          <mesh
            geometry={geometries.armPadGeo}
            position={[0, 0.94, 0.08]}
            material={materials.leather}
            castShadow
            receiveShadow
          />
        </group>
      ))}

      {/* Rear curved structural spine connecting seat plate to backrest */}
      <mesh geometry={geometries.spineGeo} material={materials.darkMetal} castShadow />

      {/* Contoured ergonomic high-back assembly */}
      <group position={[0, 2.54, -0.7]} rotation={[-0.12, 0, 0]}>
        <mesh
          geometry={geometries.backGeo}
          material={materials.leather}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={geometries.innerPadGeo}
          material={materials.insert}
          receiveShadow
        />

        {/* Blue accent vertical shoulder stripes */}
        <mesh position={[-0.53, 0.24, 0.095]} rotation={[0, 0, 0.04]} material={materials.accent}>
          <boxGeometry args={[0.055, 1.18, 0.03]} />
        </mesh>
        <mesh position={[0.53, 0.24, 0.095]} rotation={[0, 0, -0.04]} material={materials.accent}>
          <boxGeometry args={[0.055, 1.18, 0.03]} />
        </mesh>

        {/* Adjustable lumbar support cushion */}
        <mesh
          geometry={geometries.lumbarGeo}
          position={[0, -0.56, 0.13]}
          material={materials.leather}
          castShadow
        />
        <mesh position={[0, -0.56, 0.215]} rotation={[0, 0, Math.PI / 2]} material={materials.accent}>
          <capsuleGeometry args={[0.018, 0.34, 4, 10]} />
        </mesh>

        {/* Headrest twin chrome posts & contoured pillow */}
        <mesh position={[-0.13, 1.12, 0.01]} material={materials.chrome} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.3, 12]} />
        </mesh>
        <mesh position={[0.13, 1.12, 0.01]} material={materials.chrome} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.3, 12]} />
        </mesh>
        <mesh
          geometry={geometries.headrestGeo}
          position={[0, 1.29, 0.07]}
          rotation={[0.12, 0, 0]}
          material={materials.leather}
          castShadow
        />
      </group>
    </group>
  );
}
