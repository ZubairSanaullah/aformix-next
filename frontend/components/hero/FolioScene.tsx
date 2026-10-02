'use client';

import React from 'react';
import styles from './folio-hero.module.css';

interface FolioSceneProps {
  svgRef?: React.RefObject<SVGSVGElement | null>;
  isReducedMotion?: boolean;
}

export const FolioScene: React.FC<FolioSceneProps> = ({ svgRef, isReducedMotion = false }) => {
  return (
    <svg
      ref={svgRef}
      className={styles.svgScene}
      viewBox="0 0 520 370"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
    >
      {/* ── CAMERA MASTER WRAPPER (SUBTLE CAMERA EASE IN KF09: 100% -> 96%) ── */}
      <g id="folioCameraStage" transform="translate(0, 0) scale(1)">

        {/* ── HARD FLAT OFFSET SHADOW (#0B0C38) ── */}
        <polygon id="folioShadow" points="46,34 506,34 506,356 46,356" fill="#0B0C38" />

        {/* ── BACK PAPER LEAF (#E3DED2) ── */}
        <polygon id="folioBackLeaf" points="36,24 496,24 496,204 36,204" fill="#E3DED2" />

        {/* ── DIE-CUT VOIDS (DEEP NAVY #0B0C38 BEHIND PANELS) ── */}
        {/* Browser void */}
        <rect
          id="browserVoid"
          x="52"
          y="74"
          width="138"
          height="110"
          fill="#0B0C38"
          stroke="#11134D"
          strokeWidth="1.5"
        />

        {/* Phone void */}
        <rect
          id="phoneVoid"
          x="246"
          y="56"
          width="76"
          height="132"
          rx="3"
          fill="#0B0C38"
          stroke="#11134D"
          strokeWidth="1.5"
        />

        {/* ── CENTER CREASE (DASHED VECTOR FOLD LINE) ── */}
        <line
          id="centerCrease"
          x1="36"
          y1="204"
          x2="496"
          y2="204"
          stroke="#11134D"
          strokeWidth="1.5"
          strokeDasharray="5 3"
        />

        {/* ── FLOOR PAPER LEAF (#F4F1EA) ── */}
        <polygon id="folioFloorLeaf" points="36,204 496,204 476,346 56,346" fill="#F4F1EA" />

        {/* ── 2px HARD PAPER PLY EDGES ── */}
        <polygon points="56,346 476,346 476,349 56,349" fill="#CFC9BA" />
        <polygon points="58,349 478,349 478,353 58,353" fill="#0B0C38" />

        {/* ── TOP MARGIN: FIG.03 (AT LEFT, UNBLOCKED) ── */}
        <text
          x="50"
          y="46"
          fill="#11134D"
          fontFamily="Outfit, sans-serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.5"
        >
          FIG.03
        </text>

        {/* ── TOP MARGIN: STATUS CHIP & REVISION (AT RIGHT, UNBLOCKED) ── */}
        <g id="statusChipGroup" transform="translate(424, 34)">
          {/* Status chip background rect: default is outline, becomes filled #009FA8 on PASS */}
          <rect
            id="statusChipBg"
            x="0"
            y="0"
            width="56"
            height="18"
            fill={isReducedMotion ? '#009FA8' : 'none'}
            stroke="#11134D"
            strokeWidth="1.5"
          />
          {/* Status chip label: ONLY allowed labels (BUILD / TEST / PASS) */}
          <text
            id="statusTextBuild"
            x="28"
            y="13"
            textAnchor="middle"
            fill="#11134D"
            fontFamily="Outfit, sans-serif"
            fontSize="9"
            fontWeight="700"
            letterSpacing="1"
            style={{ opacity: isReducedMotion ? 0 : 1 }}
          >
            BUILD
          </text>
          <text
            id="statusTextTest"
            x="28"
            y="13"
            textAnchor="middle"
            fill="#11134D"
            fontFamily="Outfit, sans-serif"
            fontSize="9"
            fontWeight="700"
            letterSpacing="1"
            style={{ opacity: 0 }}
          >
            TEST
          </text>
          <text
            id="statusTextPass"
            x="28"
            y="13"
            textAnchor="middle"
            fill="#11134D"
            fontFamily="Outfit, sans-serif"
            fontSize="9"
            fontWeight="700"
            letterSpacing="1"
            style={{ opacity: isReducedMotion ? 1 : 0 }}
          >
            PASS
          </text>

          {/* Revision label: ONLY allowed labels (REV 03 / REV 04) */}
          <text
            id="revText03"
            x="28"
            y="29"
            textAnchor="middle"
            fill="#11134D"
            fontFamily="Outfit, sans-serif"
            fontSize="8"
            fontWeight="700"
            letterSpacing="0.5"
            style={{ opacity: isReducedMotion ? 0 : 1 }}
          >
            REV 03
          </text>
          <text
            id="revText04"
            x="28"
            y="29"
            textAnchor="middle"
            fill="#11134D"
            fontFamily="Outfit, sans-serif"
            fontSize="8"
            fontWeight="700"
            letterSpacing="0.5"
            style={{ opacity: isReducedMotion ? 1 : 0 }}
          >
            REV 04
          </text>
        </g>

        {/* ── PULL TAB SLIT ON LEFT LEAF ── */}
        <polygon points="46,240 82,240 82,256 46,256" fill="#E3DED2" stroke="#11134D" strokeWidth="1.2" />

        {/* ── PHYSICAL PULL TAB MECHANISM ── */}
        <g id="pullTabGroup" transform="translate(0, 0)">
          <rect
            id="pullTabBody"
            x="36"
            y="242"
            width="34"
            height="12"
            fill="#E3DED2"
            stroke="#11134D"
            strokeWidth="1.4"
          />
          <rect x="38" y="244" width="4" height="8" fill="#11134D" />
          <rect x="44" y="244" width="2" height="8" fill="#009FA8" />
        </g>

        {/* ── CONNECTION TRACES ── */}
        {/* Failed trace in KF06: dashed teal stroke that begins from socket and dies */}
        <path
          id="failedTrace"
          d="M102 254 H122"
          stroke="#009FA8"
          strokeWidth="2.5"
          strokeDasharray="3 2"
          strokeLinecap="square"
          fill="none"
          style={{ opacity: 0 }}
        />
        {/* Trace 1: from socket left to browser base */}
        <path
          id="trace1"
          d="M116 254 H154 V174"
          stroke="#009FA8"
          strokeWidth="2.2"
          strokeLinecap="square"
          fill="none"
          style={{ opacity: isReducedMotion ? 1 : 0 }}
        />
        {/* Trace 2: from socket right to phone base */}
        <path
          id="trace2"
          d="M182 254 H272 V182"
          stroke="#009FA8"
          strokeWidth="2.2"
          strokeLinecap="square"
          fill="none"
          style={{ opacity: isReducedMotion ? 1 : 0 }}
        />

        {/* ── BROWSER PANEL (POPS UPRIGHT OUT OF DIE-CUT VOID) ── */}
        <g
          id="browserPanel"
          transform={isReducedMotion ? 'translate(52, 64)' : 'translate(52, 64)'}
          style={{ transformOrigin: '70px 110px' }}
        >
          {/* Browser frame */}
          <rect x="0" y="0" width="138" height="110" fill="#FFFFFF" stroke="#11134D" strokeWidth="1.8" />
          {/* Chrome bar */}
          <rect x="0" y="0" width="138" height="16" fill="#11134D" />
          <circle cx="10" cy="8" r="2" fill="#009FA8" />
          <circle cx="17" cy="8" r="2" fill="#F4F1EA" />
          <circle cx="24" cy="8" r="2" fill="#E3DED2" />
          {/* Software UI interface */}
          <g id="browserContent">
            <rect x="10" y="24" width="118" height="60" fill="#F4F1EA" stroke="#009FA8" strokeWidth="1" />
            <rect x="18" y="32" width="34" height="20" fill="#11134D" />
            <line x1="22" y1="42" x2="44" y2="42" stroke="#009FA8" strokeWidth="2" />
            <rect x="58" y="32" width="46" height="4" fill="#11134D" />
            <rect x="58" y="40" width="32" height="4" fill="#11134D" opacity="0.4" />
            <rect x="18" y="60" width="102" height="16" fill="#FFFFFF" stroke="#11134D" strokeWidth="0.8" />
            <line x1="24" y1="68" x2="64" y2="68" stroke="#009FA8" strokeWidth="1.5" />
            <rect
              id="browserActiveHighlight"
              x="72"
              y="63"
              width="42"
              height="10"
              fill="#009FA8"
              opacity={isReducedMotion ? 1 : 0}
            />
          </g>
        </g>

        {/* ── PHYSICAL LINKAGE STRIP (BRIDGING BROWSER TO PHONE) ── */}
        <g id="linkageStripGroup">
          <rect
            id="linkageStrip"
            x="190"
            y="116"
            width="56"
            height="6"
            fill="#009FA8"
            stroke="#11134D"
            strokeWidth="0.6"
          />
        </g>

        {/* ── PHONE PANEL (TIPS UPRIGHT OUT OF DIE-CUT VOID) ── */}
        <g
          id="phonePanel"
          transform={isReducedMotion ? 'translate(246, 50)' : 'translate(246, 50)'}
          style={{ transformOrigin: '38px 132px' }}
        >
          {/* Phone body */}
          <rect x="0" y="0" width="76" height="132" rx="4" fill="#FFFFFF" stroke="#11134D" strokeWidth="1.8" />
          <rect x="24" y="5" width="28" height="3" rx="1.5" fill="#11134D" />
          {/* Screen UI interface */}
          <g id="phoneContent">
            <rect x="8" y="16" width="60" height="96" fill="#F4F1EA" stroke="#009FA8" strokeWidth="1" />
            <rect x="14" y="24" width="48" height="22" fill="#11134D" />
            <line x1="20" y1="35" x2="48" y2="35" stroke="#009FA8" strokeWidth="2" />
            <rect x="14" y="54" width="32" height="4" fill="#11134D" />
            <rect x="14" y="62" width="24" height="4" fill="#11134D" opacity="0.4" />
            <rect x="14" y="74" width="48" height="26" fill="#FFFFFF" stroke="#11134D" strokeWidth="0.8" />
            <line
              id="phoneActiveHighlight"
              x1="20"
              y1="87"
              x2="56"
              y2="87"
              stroke="#009FA8"
              strokeWidth="2.5"
              opacity={isReducedMotion ? 1 : 0}
            />
          </g>
        </g>

        {/* ── ASYMMETRIC SOCKET ON FLOOR LEAF ── */}
        <g id="socketGroup" transform="translate(90, 236)">
          {/* Socket outer frame */}
          <rect
            id="socketFrame"
            x="0"
            y="0"
            width="108"
            height="36"
            rx="2"
            fill="#F4F1EA"
            stroke="#009FA8"
            strokeWidth="2"
          />
          {/* Left accent strip */}
          <rect x="0" y="0" width="6" height="36" fill="#009FA8" />

          {/* Solid obstruction stop on top-left wall (where reversed key collides in KF06 at x=104..120) */}
          <rect
            id="socketKeyStop"
            x="14"
            y="2"
            width="16"
            height="5"
            fill="#11134D"
            opacity="0.35"
          />

          {/* Asymmetric key notch receiver on top wall (accepts corrected key tab at x=134..150) */}
          <rect
            id="socketKeyNotch"
            x="44"
            y="2"
            width="16"
            height="6"
            fill="#E3DED2"
            stroke="#11134D"
            strokeWidth="1"
          />

          {/* Socket interior landing cavity */}
          <rect
            x="12"
            y="6"
            width="88"
            height="24"
            fill="#E3DED2"
            stroke="#11134D"
            strokeWidth="0.8"
            strokeDasharray="2 2"
          />
        </g>

        {/* ── INITIAL WAITING CARD OUTLINE (KF01-KF04) ── */}
        <rect
          id="cardWaitOutline"
          x="320"
          y="256"
          width="48"
          height="22"
          fill="none"
          stroke="#11134D"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity={isReducedMotion ? 0 : 0.4}
        />

        {/* ── COMPONENT CARD (PHYSICALLY CARRIED, JAMMED, FLIPPED, SEATED) ── */}
        <g
          id="componentCard"
          transform={isReducedMotion ? 'translate(104, 242)' : 'translate(320, 256)'}
        >
          {/* Card main body */}
          <rect
            id="cardBody"
            x="0"
            y="0"
            width="48"
            height="22"
            fill="#F4F1EA"
            stroke="#11134D"
            strokeWidth="1.6"
          />

          {/* Asymmetric Key Notch tab on the card (moves from wrong left to right on flip) */}
          <rect
            id="cardKeyTab"
            x="4"
            y="-4"
            width="12"
            height="5"
            fill="#009FA8"
            stroke="#11134D"
            strokeWidth="1"
          />

          {/* Card hardware micro-component graphic (NO TEXT) */}
          <rect x="8" y="4" width="20" height="14" fill="#11134D" />
          <line x1="12" y1="11" x2="24" y2="11" stroke="#009FA8" strokeWidth="2" />
          <line x1="32" y1="7" x2="42" y2="7" stroke="#11134D" strokeWidth="1" />
          <line x1="32" y1="12" x2="38" y2="12" stroke="#11134D" strokeWidth="1" opacity="0.5" />
        </g>

        {/* ── ARTICULATED ORBIT RIG (LOCKED 2D VECTOR, ANATOMICAL HIERARCHY) ── */}
        <g
          id="orbitRig"
          transform={isReducedMotion ? 'translate(366, 186) scale(0.92)' : 'translate(75, 186) scale(0.92)'}
        >
          {/* Contact shadow on floor leaf: firmly grounded under feet */}
          <ellipse id="orbitShadow" cx="50" cy="120" rx="22" ry="3.5" fill="#0B0C38" />

          {/* Left leg group (hip joint at 42, 94) */}
          <g id="orbitLegGroupL" transform="translate(42, 94)">
            <rect x="-3" y="8" width="6" height="10" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
            <rect id="orbitFootL" x="-6" y="18" width="12" height="8" rx="2" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
          </g>

          {/* Right leg group (hip joint at 58, 94) */}
          <g id="orbitLegGroupR" transform="translate(58, 94)">
            <rect x="-3" y="8" width="6" height="10" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
            <rect id="orbitFootR" x="-6" y="18" width="12" height="8" rx="2" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
          </g>

          {/* Pelvis / hip band */}
          <rect id="orbitHips" x="37" y="94" width="26" height="9" rx="2" fill="#2A2E8A" />

          {/* Torso body & chevron plate */}
          <g id="orbitTorsoGroup">
            <path d="M32 68L36 94H64L68 68H32Z" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
            <path d="M38 72H62L58 90H42L38 72Z" fill="#2A2E8A" />
          </g>

          {/* Neck */}
          <rect x="46" y="60" width="8" height="8" fill="#2A2E8A" />

          {/* Head Group (pivot neck 50, 60) */}
          <g id="orbitHeadGroup" transform="translate(50, 60)">
            <rect x="-28" y="-44" width="56" height="46" rx="23" fill="#11134D" stroke="#009FA8" strokeWidth="0.8" />
            <rect x="-23" y="-33" width="46" height="25" rx="12" fill="#0B0C38" />

            {/* Expressions on dark visor */}
            {/* 1. Neutral focused (KF01) */}
            <path
              id="visorSmileNeutral"
              d="M-7 -20 H 7"
              stroke="#009FA8"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ opacity: isReducedMotion ? 0 : 1 }}
            />
            {/* 2. Blink */}
            <path
              id="visorBlink"
              d="M-2 -20 H 2"
              stroke="#009FA8"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ opacity: 0 }}
            />
            {/* 3. Curious / Puzzled (KF06-KF07 Mismatch) */}
            <path
              id="visorSmilePuzzled"
              d="M-8 -19 C -3 -23 3 -17 8 -21"
              stroke="#009FA8"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ opacity: 0 }}
            />
            {/* 4. Success smile arc (KF08-KF09) */}
            <path
              id="visorSmileSuccess"
              d="M-10 -21 C -6 -14 6 -14 10 -21"
              stroke="#009FA8"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ opacity: isReducedMotion ? 1 : 0 }}
            />
          </g>

          {/* ── LEFT ARM HIERARCHY (SHOULDER -> UPPER ARM -> FOREARM -> WRIST -> HAND) ── */}
          <g id="orbitArmGroupL" transform="translate(31, 70)">
            {/* Shoulder cap */}
            <circle cx="0" cy="0" r="3.5" fill="#2A2E8A" />
            {/* Upper arm segment */}
            <line x1="0" y1="0" x2="-7" y2="11" stroke="#11134D" strokeWidth="6" strokeLinecap="round" />

            {/* Forearm & Hand at elbow (-7, 11) */}
            <g id="orbitForearmGroupL" transform="translate(-7, 11)">
              {/* Forearm segment */}
              <line x1="0" y1="0" x2="-3" y2="7" stroke="#11134D" strokeWidth="5.5" strokeLinecap="round" />

              {/* Hand at wrist (-3, 7) */}
              <g id="orbitHandGroupL" transform="translate(-3, 7)">
                {/* Violet wrist */}
                <circle cx="0" cy="0" r="4.5" fill="#6A5CD6" />
                {/* Active teal segmented fingers */}
                <rect x="-3.5" y="1" width="7" height="5.5" rx="1.5" fill="#009FA8" />
              </g>
            </g>
          </g>

          {/* ── RIGHT ARM HIERARCHY (SHOULDER -> UPPER ARM -> FOREARM -> WRIST -> HAND) ── */}
          <g id="orbitArmGroupR" transform="translate(69, 70)">
            {/* Shoulder cap */}
            <circle cx="0" cy="0" r="3.5" fill="#2A2E8A" />
            {/* Upper arm segment */}
            <line x1="0" y1="0" x2="7" y2="11" stroke="#11134D" strokeWidth="6" strokeLinecap="round" />

            {/* Forearm & Hand at elbow (7, 11) */}
            <g id="orbitForearmGroupR" transform="translate(7, 11)">
              {/* Forearm segment */}
              <line x1="0" y1="0" x2="3" y2="7" stroke="#11134D" strokeWidth="5.5" strokeLinecap="round" />

              {/* Hand at wrist (3, 7) */}
              <g id="orbitHandGroupR" transform="translate(3, 7)">
                {/* Violet wrist */}
                <circle cx="0" cy="0" r="4.5" fill="#6A5CD6" />
                {/* Active teal segmented fingers */}
                <rect x="-3.5" y="1" width="7" height="5.5" rx="1.5" fill="#009FA8" />
              </g>
            </g>
          </g>

        </g>

        {/* ── GAP MEASUREMENT BRACKET & TICK ROW (KF06 FAILURE STATE AT SOCKET) ── */}
        <g id="gapBracketGroup" transform="translate(104, 218)" style={{ opacity: 0 }}>
          {/* Dimension bracket line showing physical gap */}
          <path d="M0 6 V0 H18 V6" stroke="#009FA8" strokeWidth="1.5" fill="none" />
          {/* Measurement tick marks */}
          <line x1="4.5" y1="0" x2="4.5" y2="4" stroke="#11134D" strokeWidth="1" />
          <line x1="9" y1="0" x2="9" y2="6" stroke="#009FA8" strokeWidth="1.5" />
          <line x1="13.5" y1="0" x2="13.5" y2="4" stroke="#11134D" strokeWidth="1" />
        </g>

      </g>
    </svg>
  );
};

export default FolioScene;
