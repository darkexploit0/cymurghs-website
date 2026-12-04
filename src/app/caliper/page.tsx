"use client";
import LightRays from "../LightRays";
import { useLanguage } from "../components/LanguageContext";
import { pageTranslations } from "../components/pageTranslations";
import MenuBar from "../MenuBar";
import Footer from "../components/Footer";
import CaliperFeaturesMotion from "./components/CaliperFeaturesMotion";
import CaliperViewer from "./components/CaliperViewer";
import BackgroundMusic from "./components/music";

export default function CaliperPage() {
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].caliper;
  return (
    <div
        style={{
          width: "100%",
          minHeight: "100vh",
          position: "relative",
          backgroundColor: "#000000",
        }}
      >
        <MenuBar />
        <BackgroundMusic />

        <section className="caliper-viewer-hero" aria-labelledby="caliper-viewer-title">
          <LightRays
            raysOrigin="top-center"
            raysColor="#FD7A1C"
            raysSpeed={1.5}
            lightSpread={0.8}
            rayLength={1.2}
            followMouse
            mouseInfluence={0.1}
            noiseAmount={0.1}
            distortion={0.05}
            className="custom-rays"
          />

          <div className="caliper-viewer-hero__backdrop" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/caliper-monitor.png" alt="" />
          </div>

          <div className="caliper-viewer-hero__heading">
            <p>{copy.eyebrow}</p>
            <h1 id="caliper-viewer-title">{copy.title}</h1>
          </div>

          <CaliperViewer />
        </section>


        <CaliperFeaturesMotion>
          {copy.features.map((feature, index) => (
            <article
              key={feature.title}
              className={`robot-feature ${index % 2 === 0 ? "align-left" : "align-right"}`}
              data-caliper-feature
            >
              <div className={`feature-content ${index % 2 === 1 ? "reverse" : ""}`}>
                <div className="feature-text">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
                <div className="feature-image" aria-hidden="true">
                  <img src="/robot-cad.png" alt="" />
                </div>
              </div>
            </article>
          ))}
        </CaliperFeaturesMotion>

        <Footer />

        <style>{`
          .robot-features-section {
            display: flex;
            flex-direction: column;
            gap: 18vh;
            padding: 120px 6vw 160px;
            max-width: 1100px;
            margin: 0 auto;
          }

          .robot-feature {
            max-width: 780px;
            padding: 6px 0;
            min-height: 62vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            color: #f4f4f4;
            transition: transform 0.2s linear, opacity 0.2s linear;
            will-change: transform, opacity;
          }

          .robot-feature.align-left {
            transform: translate3d(-180px, 0, 0);
            opacity: 0.25;
          }

          .robot-feature.align-right {
            transform: translate3d(180px, 0, 0);
            opacity: 0.25;
          }

          .feature-content {
            display: flex;
            align-items: center;
            gap: 28px;
            width: 100%;
          }

          .feature-content.reverse {
            flex-direction: row-reverse;
          }

          .feature-text {
            flex: 1;
          }

          .robot-feature h3 {
            margin: 0 0 8px;
            color: #fd7a1c;
            font-size: clamp(1.1rem, 2vw, 1.4rem);
          }

          .robot-feature p {
            margin: 0;
            line-height: 1.6;
            color: rgba(255, 255, 255, 0.85);
          }

          .feature-image {
            width: 170px;
            height: 170px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 14px;
            border: 1px solid rgba(253, 122, 28, 0.25);
            background: rgba(10, 10, 10, 0.5);
            flex-shrink: 0;
          }

          .feature-image img {
            width: 86%;
            height: 86%;
            object-fit: contain;
          }

          .align-left {
            align-self: flex-start;
          }

          .align-right {
            align-self: flex-end;
          }

          @media (max-width: 768px) {
            .robot-features-section {
              padding-top: 70px;
              gap: 12vh;
            }

            .robot-feature {
              max-width: 100%;
              min-height: 52vh;
            }

            .feature-content,
            .feature-content.reverse {
              flex-direction: column;
              align-items: flex-start;
              gap: 16px;
            }

            .align-left,
            .align-right {
              align-self: stretch;
            }
          }
        `}</style>
      </div>
  );
}

