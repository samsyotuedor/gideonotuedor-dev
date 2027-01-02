"use client";
import CanvasLoader from "@/components/Loader";
import { useTheme } from "@/components/ThemeProvider";
import { OrbitControls, Preload, useGLTF, Environment, ContactShadows, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { WorkstationChair } from "./WorkstationChair";

const FLOOR_Y = -5.45;
const TABLE_BOTTOM_Y = -2.53;
const LEG_HEIGHT = TABLE_BOTTOM_Y - FLOOR_Y;
const LEG_CENTER_Y = FLOOR_Y + LEG_HEIGHT / 2;

const DeskFrame = ({ isLight }: { isLight: boolean }) => {
	const legColor = isLight ? "#334155" : "#2f394b";
	const footColor = "#111827";
	const legZPositions = [-6.1, 6.6];

	return (
		<group name="desk_frame">
			{legZPositions.map((zPos) => (
				<group key={zPos} position={[0, 0, zPos]}>
					{/* Front vertical post */}
					<mesh position={[2.45, LEG_CENTER_Y, 0]} castShadow receiveShadow>
						<boxGeometry args={[0.26, LEG_HEIGHT, 0.26]} />
						<meshStandardMaterial color={legColor} metalness={0.82} roughness={0.32} />
					</mesh>
					{/* Rear vertical post */}
					<mesh position={[-2.45, LEG_CENTER_Y, 0]} castShadow receiveShadow>
						<boxGeometry args={[0.26, LEG_HEIGHT, 0.26]} />
						<meshStandardMaterial color={legColor} metalness={0.82} roughness={0.32} />
					</mesh>
					{/* Bottom runner connecting front & rear posts flush above glides */}
					<mesh position={[0, FLOOR_Y + 0.17, 0]} castShadow receiveShadow>
						<boxGeometry args={[5.16, 0.22, 0.26]} />
						<meshStandardMaterial color={legColor} metalness={0.82} roughness={0.32} />
					</mesh>
					{/* Leveling rubber feet flush on FLOOR_Y */}
					<mesh position={[2.45, FLOOR_Y + 0.03, 0]}>
						<cylinderGeometry args={[0.16, 0.17, 0.06, 16]} />
						<meshStandardMaterial color={footColor} roughness={0.9} metalness={0.05} />
					</mesh>
					<mesh position={[-2.45, FLOOR_Y + 0.03, 0]}>
						<cylinderGeometry args={[0.16, 0.17, 0.06, 16]} />
						<meshStandardMaterial color={footColor} roughness={0.9} metalness={0.05} />
					</mesh>
				</group>
			))}

			{/* Rear structural crossbar */}
			<mesh position={[-2.45, TABLE_BOTTOM_Y - 1.15, 0.25]} castShadow receiveShadow>
				<boxGeometry args={[0.16, 0.24, 12.7]} />
				<meshStandardMaterial color={legColor} metalness={0.78} roughness={0.36} />
			</mesh>
		</group>
	);
};

const Computers = ({ isMobile, isLight }: { isMobile: boolean; isLight: boolean }) => {
	const computer = useGLTF("/desktop_pc/scene.gltf");
	return (
		<group>
			{isLight ? (
				<>
					{/* Bright, soft studio lighting for light mode */}
					<ambientLight intensity={0.9} />
					<hemisphereLight intensity={0.6} groundColor="#e2e8f0" color="#ffffff" />
					<directionalLight
						position={[5, 10, 7]}
						intensity={1.4}
						castShadow
						shadow-mapSize={2048}
						color="#ffffff"
					/>
					<directionalLight position={[-6, 4, -4]} intensity={0.5} color="#dbeafe" />
					<pointLight position={[0, 4, 4]} intensity={0.6} color="#ffffff" />
				</>
			) : (
				<>
					<hemisphereLight intensity={0.38} groundColor="#0f172a" color="#cbd5e1" />
					<directionalLight position={[12, 8, 8]} intensity={0.8} color="#e2e8f0" />
					<directionalLight position={[-8, 6, 12]} intensity={0.7} color="#93c5fd" />
					<pointLight intensity={1} />
					<spotLight
						position={[-20, 50, 10]}
						angle={0.12}
						penumbra={1}
						intensity={1}
						castShadow
						shadow-mapSize={1024}
					/>
				</>
			)}
			<group
				rotation={[0, -0.15, -0.05]}
				scale={isMobile ? 0.54 : 0.6}
			>
				{/* Shift inner assembly so full desk + legs + chair + monitor center vertically at y = 0 */}
				<group position={[0, 1.455, 0]}>
					<primitive
						object={computer.scene}
						position={[0.61, -2.26, -1.25]}
					/>
					<DeskFrame isLight={isLight} />
					<WorkstationChair
						position={[4.45, FLOOR_Y, 5.65]}
						rotation={[0, -2.26, 0]}
						scale={1.48}
						isLight={isLight}
					/>
				</group>
			</group>
			{isLight && (
				<ContactShadows
					position={[0, isMobile ? -2.18 : -2.42, 0]}
					opacity={0.35}
					scale={20}
					blur={2.5}
					far={6}
					color="#1e293b"
				/>
			)}
		</group>
	);
};

// Preload the model
useGLTF.preload("/desktop_pc/scene.gltf");

// Fallback component when 3D model fails to load
const FallbackDisplay = () => (
	<div className="flex items-center justify-center h-full w-full">
		<div className="text-center space-y-4">
			<div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center">
				<svg
					className="w-12 h-12 text-primary"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={1.5}
						d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
					/>
				</svg>
			</div>
			<p className="text-muted-foreground text-sm">3D Model Loading...</p>
		</div>
	</div>
);

const ComputersCanvas = () => {
	const [isMobile, setIsMobile] = useState(false);
	const [loadError, setLoadError] = useState(false);
	const { theme } = useTheme();
	const isLight = theme === "light";

	useEffect(() => {
		const mediaQuery = window.matchMedia("(max-width: 500px)");
		setIsMobile(mediaQuery.matches);
		const handleMediaQueryChange = (event: MediaQueryListEvent) => {
			setIsMobile(event.matches);
		};
		mediaQuery.addEventListener("change", handleMediaQueryChange);

		return () => {
			mediaQuery.removeEventListener("change", handleMediaQueryChange);
		};
	}, []);

	if (loadError) {
		return <FallbackDisplay />;
	}

	return (
		<Canvas
			frameloop="demand"
			shadows
			dpr={[1, 2]}
			camera={{ position: [17.6, 0, 2.8], fov: 25 }}
			gl={{ preserveDrawingBuffer: true, antialias: true }}
			onError={() => setLoadError(true)}
		>
			<Suspense fallback={<CanvasLoader />}>
				<Environment resolution={128} frames={1}>
					<Lightformer
						form="rect"
						intensity={isLight ? 2.1 : 0.65}
						position={[0, 8, 4]}
						rotation={[Math.PI / 2, 0, 0]}
						scale={[14, 14, 1]}
						color="#ffffff"
					/>
					<Lightformer
						form="rect"
						intensity={isLight ? 1.3 : 0.55}
						position={[8, 2, 6]}
						rotation={[0, -Math.PI / 3, 0]}
						scale={[8, 6, 1]}
						color={isLight ? "#dbeafe" : "#e2e8f0"}
					/>
					<Lightformer
						form="rect"
						intensity={isLight ? 0.9 : 0.4}
						position={[-8, 3, -4]}
						rotation={[0, Math.PI / 2.2, 0]}
						scale={[10, 6, 1]}
						color={isLight ? "#e2e8f0" : "#94a3b8"}
					/>
				</Environment>
				<OrbitControls
					enableZoom={false}
					target={[0, 0, 0]}
					maxPolarAngle={Math.PI / 2}
					minPolarAngle={Math.PI / 2}
				/>
				<Computers isMobile={isMobile} isLight={isLight} />
			</Suspense>
			<Preload all />
		</Canvas>
	);
};

export { ComputersCanvas };
