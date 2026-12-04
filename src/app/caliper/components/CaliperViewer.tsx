"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import { useLanguage } from "../../components/LanguageContext";
import { pageTranslations } from "../../components/pageTranslations";

const MODEL_URL = "/caliper/caliper.glb";
const YAW_POLAR_ANGLE = Math.PI * 0.42;

function LoadingStatus({ ready }: { ready: boolean }) {
  const { progress } = useProgress();
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].caliper;

  if (ready) return null;

  return (
    <div className="caliper-viewer__loading" role="status" aria-live="polite">
      <span className="caliper-viewer__loading-value">{Math.round(progress)}%</span>
      <span className="caliper-viewer__loading-label">{copy.loading}</span>
      <span className="caliper-viewer__loading-track" aria-hidden>
        <span style={{ width: `${progress}%` }} />
      </span>
    </div>
  );
}

function CaliperModel({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF(MODEL_URL);

  useEffect(() => {
    onReady();
  }, [onReady]);

  return (
    <Center>
      <primitive object={scene} dispose={null} rotation={[0, 0, 0]} />
    </Center>
  );
}

export default function CaliperViewer() {
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].caliper;
  const [autoRotate, setAutoRotate] = useState(true);
  const [modelReady, setModelReady] = useState(false);
  const [viewVersion, setViewVersion] = useState(0);
  const handleModelReady = useCallback(() => setModelReady(true), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAutoRotate(false);
    }
  }, []);

  const resetView = () => {
    setModelReady(false);
    setAutoRotate(true);
    setViewVersion((version) => version + 1);
  };

  return (
    <div className="caliper-viewer" aria-label={copy.modelAria}>
      <Canvas
        key={viewVersion}
        className="caliper-viewer__canvas"
        camera={{ fov: 34, near: 1, far: 10000, position: [0, 700, 2710] }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        fallback={<p className="caliper-viewer__fallback">{copy.unsupported}</p>}
      >
        <hemisphereLight color="#ffffff" groundColor="#1f0c04" intensity={0.9} />
        <directionalLight color="#ffffff" intensity={1.4} position={[8, 12, 10]} />
        <directionalLight color="#fd7a1c" intensity={0.7} position={[-10, 3, -8]} />

        <Suspense fallback={null}>
          <CaliperModel onReady={handleModelReady} />
        </Suspense>

        <OrbitControls
          makeDefault
          autoRotate={autoRotate && modelReady}
          autoRotateSpeed={0.7}
          enableDamping
          dampingFactor={0.06}
          enablePan={false}
          enableZoom={false}
          target={[0, 0, 0]}
          minPolarAngle={YAW_POLAR_ANGLE}
          maxPolarAngle={YAW_POLAR_ANGLE}
          onStart={() => setAutoRotate(false)}
        />
      </Canvas>

      <LoadingStatus ready={modelReady} />

      <div className="caliper-viewer__toolbar" aria-label={copy.controlsAria}>
        <button
          type="button"
          className={`caliper-viewer__control ${autoRotate ? "is-active" : ""}`}
          onClick={() => setAutoRotate((current) => !current)}
          aria-pressed={autoRotate}
        >
          <span className="caliper-viewer__control-dot" aria-hidden />
          {copy.autoRotate}
        </button>
        <button type="button" className="caliper-viewer__control" onClick={resetView}>
          {copy.reset}
        </button>
      </div>

      <p className="caliper-viewer__hint">
        <span>{copy.dragHint}</span>
        <span aria-hidden>•</span>
        <span>{copy.axisHint}</span>
      </p>
    </div>
  );
}

