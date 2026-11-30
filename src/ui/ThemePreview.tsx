import React from "react";
import type { Palette, Theme } from "../themes/tokens";

/** A miniature page drawn from the palette itself: no image, never fails to load. */
const Half = ({ palette, font }: { palette: Palette; font: string }) => (
  <div className="rpt-preview-half" style={{ background: palette.bg, color: palette.text, fontFamily: font }}>
    <div className="rpt-preview-side" style={{ background: palette.bgAlt, borderColor: palette.border }} />
    <div className="rpt-preview-page">
      <div className="rpt-preview-title" style={{ color: palette.title }}>Aa</div>
      {[0, 1, 2].map((row) => (
        <div key={row} className="rpt-preview-row">
          <span className="rpt-preview-bullet" style={{ background: palette.bullet }} />
          <span className="rpt-preview-line" style={{ background: row === 1 ? palette.textMuted : palette.text, width: `${70 - row * 12}%` }} />
        </div>
      ))}
      <div className="rpt-preview-row">
        <span className="rpt-preview-pill" style={{ background: palette.tagBg, color: palette.tag }}>#tag</span>
        <span className="rpt-preview-link" style={{ color: palette.link }}>link</span>
      </div>
    </div>
  </div>
);

export const ThemePreview = ({ theme }: { theme: Theme }) => (
  <div className="rpt-preview" aria-hidden="true">
    <Half palette={theme.light} font={theme.fonts.heading} />
    <Half palette={theme.dark} font={theme.fonts.heading} />
  </div>
);
