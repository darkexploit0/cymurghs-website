"use client";

import { SiteFooter } from "./newfooter";
import PixelStars from "./starfooter";
import { TetrisGame } from "./tetris";

export default function Footer() {
  return (
    <footer className="cym-footer" role="contentinfo">
      <PixelStars />
      <div className="cym-footer__glow" aria-hidden />

      <div className="cym-footer__content">
        <div className="cym-footer__layout">
          <SiteFooter />

          <div className="cym-footer__game">
            <p className="cym-footer__eyebrow">CYMURGHS // PLAYGROUND</p>
            <TetrisGame />
          </div>
        </div>
      </div>
    </footer>
  );
}
