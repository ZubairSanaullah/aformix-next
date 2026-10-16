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

        {/* ── PULL TAB SLIT ON LEFT FLOOR LEAF ── */}
        <polygon points="46,240 82,240 82,256 46,256" fill="#E3DED2" stroke="#11134D" strokeWidth="1.2" />

        {/* ── PHYSICAL PULL TAB MECHANISM (rests on the slit, fully on the paper) ── */}
        <g id="pullTabGroup" transform="translate(0, 0)">
          <rect
            id="pullTabBody"
            x="46"
            y="242"
            width="34"
            height="12"
            fill="#E3DED2"
            stroke="#11134D"
            strokeWidth="1.4"
          />
          <rect x="48" y="244" width="4" height="8" fill="#11134D" />
          <rect x="54" y="244" width="2" height="8" fill="#009FA8" />
        </g>

        {/* ── CONNECTION TRACES (ORIGINATING FROM SEATED CARD AT x=370) ── */}
        <path
          id="trace1"
          d="M 370 265 H 154 V 174"
          stroke="#009FA8"
          strokeWidth="2.2"
          strokeLinecap="square"
          fill="none"
          style={{ opacity: isReducedMotion ? 1 : 0 }}
        />
        <path
          id="trace2"
          d="M 370 265 H 280 V 182"
          stroke="#009FA8"
          strokeWidth="2.2"
          strokeLinecap="square"
          fill="none"
          style={{ opacity: isReducedMotion ? 1 : 0 }}
        />

        {/* ── BROWSER PANEL (POPS UPRIGHT OUT OF DIE-CUT VOID) ──
            Reduced motion renders the SAME risen position (y=0) the animation ends on. */}
        <g
          id="browserPanel"
          transform={isReducedMotion ? 'translate(52, 0)' : 'translate(52, 64)'}
          style={{ transformOrigin: '70px 110px' }}
        >
          <rect x="0" y="0" width="138" height="110" fill="#FFFFFF" stroke="#11134D" strokeWidth="1.8" />
          <rect x="0" y="0" width="138" height="16" fill="#11134D" />
          <circle cx="10" cy="8" r="2" fill="#009FA8" />
          <circle cx="17" cy="8" r="2" fill="#F4F1EA" />
          <circle cx="24" cy="8" r="2" fill="#E3DED2" />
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
          transform={isReducedMotion ? 'translate(246, 0)' : 'translate(246, 50)'}
          style={{ transformOrigin: '38px 132px' }}
        >
          <rect x="0" y="0" width="76" height="132" rx="4" fill="#FFFFFF" stroke="#11134D" strokeWidth="1.8" />
          <rect x="24" y="5" width="28" height="3" rx="1.5" fill="#11134D" />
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

        {/* ── INITIAL WAITING CARD STAGING BAY (LEFT FLOOR LEAF: KF01-KF04) ──
            x=140 keeps Orbit's resting hand clear of the outline at KF01. */}
        <rect
          id="cardWaitOutline"
          x="140"
          y="256"
          width="48"
          height="22"
          fill="none"
          stroke="#11134D"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          opacity={isReducedMotion ? 0 : 0.75}
        />

        {/* ── ASYMMETRIC REAL SOCKET ON RIGHT FLOOR LEAF ── */}
        <g id="socketGroup" transform="translate(344, 246)">
          <rect
            id="socketFrame"
            x="0"
            y="0"
            width="96"
            height="38"
            rx="2"
            fill="#F4F1EA"
            stroke="#009FA8"
            strokeWidth="2"
          />
          <rect x="0" y="0" width="6" height="38" fill="#009FA8" />

          <rect
            id="socketKeyStop"
            x="8"
            y="2"
            width="18"
            height="6"
            fill="#11134D"
            opacity="0.75"
          />

          <rect
            id="socketKeyNotch"
            x="48"
            y="2"
            width="18"
            height="6"
            fill="#E3DED2"
            stroke="#11134D"
            strokeWidth="1"
          />

          <rect
            x="12"
            y="6"
            width="76"
            height="26"
            fill="#E3DED2"
            stroke="#11134D"
            strokeWidth="0.8"
            strokeDasharray="2 2"
          />

          <rect x="18" y="24" width="6" height="4" fill="#009FA8" />
        </g>

        {/* ── ARTICULATED ORBIT RIG (LOCKED 2D VECTOR, ANATOMICAL HIERARCHY) ── */}
        <g
          id="orbitRig"
          transform={isReducedMotion ? 'translate(195, 186) scale(0.92)' : 'translate(72, 186) scale(0.92)'}
        >
          <ellipse id="orbitShadow" cx="50" cy="118" rx="23" ry="3.8" fill="#0B0C38" />

          <g id="orbitLegGroupL">
            <rect x="37.5" y="91" width="7" height="19" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
            <rect x="37" y="108" width="8" height="2.5" rx="1" fill="#2A2E8A" />
            <rect id="orbitFootL" x="35.5" y="110.5" width="11" height="7.5" rx="2.2" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
            <line x1="37" y1="116.5" x2="45" y2="116.5" stroke="#009FA8" strokeWidth="0.8" strokeLinecap="round" />
          </g>

          <g id="orbitLegGroupR">
            <rect x="55.5" y="91" width="7" height="19" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
            <rect x="55" y="108" width="8" height="2.5" rx="1" fill="#2A2E8A" />
            <rect id="orbitFootR" x="53.5" y="110.5" width="11" height="7.5" rx="2.2" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
            <line x1="55" y1="116.5" x2="63" y2="116.5" stroke="#009FA8" strokeWidth="0.8" strokeLinecap="round" />
          </g>

          <rect id="orbitHips" x="35" y="89" width="30" height="9" rx="2" fill="#2A2E8A" />

          <g id="orbitTorsoGroup">
            <polygon points="30,64 35,92 65,92 70,64" fill="#11134D" stroke="#009FA8" strokeWidth="0.5" />
            <polygon points="36,68 40,88 60,88 64,68" fill="#2A2E8A" />
          </g>

          <rect id="orbitNeck" x="46" y="58" width="8" height="8" fill="#2A2E8A" />

          <g id="orbitHeadGroup">
            <rect x="22" y="18" width="56" height="44" rx="22" fill="#11134D" stroke="#009FA8" strokeWidth="0.8" />
            <rect x="27" y="27" width="46" height="26" rx="12" fill="#0B0C38" />

            <path
              id="visorSmileNeutral"
              d="M 43 40 H 57"
              stroke="#009FA8"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ opacity: isReducedMotion ? 0 : 1 }}
            />
            <path
              id="visorBlink"
              d="M 48 40 H 52"
              stroke="#009FA8"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ opacity: 0 }}
            />
            <path
              id="visorSmilePuzzled"
              d="M 42 41 C 47 37 53 43 58 39"
              stroke="#009FA8"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ opacity: 0 }}
            />
            <path
              id="visorSmileSuccess"
              d="M 40 39 C 44 46 56 46 60 39"
              stroke="#009FA8"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ opacity: isReducedMotion ? 1 : 0 }}
            />
          </g>

          {/* ── LEFT ARM ──
              Teal under-stroke gives the navy arm a crisp rim.
              Natural relaxed stance with comfortable clearance from torso and hips. */}
          <g id="orbitArmGroupL" transform="translate(28, 66)">
            <circle cx="0" cy="0" r="4.5" fill="#2A2E8A" stroke="#009FA8" strokeWidth="0.6" />
            <line x1="0" y1="0" x2="-1" y2="21" stroke="#009FA8" strokeWidth="7.4" strokeLinecap="round" />
            <line x1="0" y1="0" x2="-1" y2="21" stroke="#11134D" strokeWidth="5.8" strokeLinecap="round" />

            <g id="orbitHandGroupL" transform="translate(-1, 0)">
              <rect x="-4.5" y="20" width="9" height="7" rx="2.5" fill="#6A5CD6" stroke="#11134D" strokeWidth="0.8" />
              <rect x="-3.8" y="26" width="2.2" height="5" rx="1" fill="#009FA8" stroke="#11134D" strokeWidth="0.5" />
              <rect x="-1.1" y="26" width="2.2" height="5.5" rx="1" fill="#009FA8" stroke="#11134D" strokeWidth="0.5" />
              <rect x="1.6" y="26" width="2.2" height="5" rx="1" fill="#009FA8" stroke="#11134D" strokeWidth="0.5" />
              <rect x="2.5" y="21" width="2" height="4" rx="1" fill="#009FA8" stroke="#11134D" strokeWidth="0.5" />
            </g>
          </g>

          {/* ── RIGHT ARM ── */}
          <g id="orbitArmGroupR" transform="translate(72, 66)">
            <circle cx="0" cy="0" r="4.5" fill="#2A2E8A" stroke="#009FA8" strokeWidth="0.6" />
            <line x1="0" y1="0" x2="1" y2="21" stroke="#009FA8" strokeWidth="7.4" strokeLinecap="round" />
            <line x1="0" y1="0" x2="1" y2="21" stroke="#11134D" strokeWidth="5.8" strokeLinecap="round" />

            <g id="orbitHandGroupR" transform="translate(1, 0)">
              <rect x="-4.5" y="20" width="9" height="7" rx="2.5" fill="#6A5CD6" stroke="#11134D" strokeWidth="0.8" />
              <rect x="-3.8" y="26" width="2.2" height="5" rx="1" fill="#009FA8" stroke="#11134D" strokeWidth="0.5" />
              <rect x="-1.1" y="26" width="2.2" height="5.5" rx="1" fill="#009FA8" stroke="#11134D" strokeWidth="0.5" />
              <rect x="1.6" y="26" width="2.2" height="5" rx="1" fill="#009FA8" stroke="#11134D" strokeWidth="0.5" />
              <rect x="-4.5" y="21" width="2" height="4" rx="1" fill="#009FA8" stroke="#11134D" strokeWidth="0.5" />
            </g>
          </g>

        </g>

        {/* ── COMPONENT CARD (IN FRONT OF ORBIT TORSO FOR CARRY VISIBILITY) ── */}
        <g
          id="componentCard"
          transform={isReducedMotion ? 'translate(370, 255)' : 'translate(140, 256)'}
          opacity={isReducedMotion ? 1 : 0}
        >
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

          <rect
            id="cardKeyTab"
            x="4"
            y="-5"
            width="14"
            height="6"
            fill="#009FA8"
            stroke="#11134D"
            strokeWidth="1"
          />

          <rect x="8" y="4" width="20" height="14" fill="#11134D" />
          <line x1="12" y1="11" x2="24" y2="11" stroke="#009FA8" strokeWidth="2" />
          <line x1="32" y1="7" x2="42" y2="7" stroke="#11134D" strokeWidth="1" />
          <line x1="32" y1="12" x2="38" y2="12" stroke="#11134D" strokeWidth="1" opacity="0.5" />
          <line id="cardEdgeSpine" x1="24" y1="0" x2="24" y2="22" stroke="#11134D" strokeWidth="1.2" opacity="0" />
        </g>

        {/* ── TOP-LAYER FAILURE INDICATORS (KF06) ── */}
        <g id="failedTraceGroup" style={{ opacity: 0 }}>
          <path
            id="failedTrace"
            d="M 344 246 V 214 H 300"
            stroke="#009FA8"
            strokeWidth="3"
            strokeLinecap="square"
            strokeDasharray="6 3"
            fill="none"
          />
          <line x1="300" y1="208" x2="300" y2="220" stroke="#009FA8" strokeWidth="2.8" strokeLinecap="square" />
          <line x1="296" y1="210" x2="304" y2="218" stroke="#11134D" strokeWidth="2" strokeLinecap="round" />
          <line x1="304" y1="210" x2="296" y2="218" stroke="#11134D" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M 344 265 H 318"
            stroke="#009FA8"
            strokeWidth="3"
            strokeLinecap="square"
            strokeDasharray="5 3"
            fill="none"
          />
          <line x1="318" y1="259" x2="318" y2="271" stroke="#009FA8" strokeWidth="2.8" strokeLinecap="square" />
          <line x1="314" y1="261" x2="322" y2="269" stroke="#11134D" strokeWidth="2" strokeLinecap="round" />
          <line x1="322" y1="261" x2="314" y2="269" stroke="#11134D" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Gap measurement bracket & tick row: spans the 26px gap between card edge (318) and socket (344) */}
        <g id="gapBracketGroup" transform="translate(318, 238)" style={{ opacity: 0 }}>
          <path d="M 0 8 V 0 H 26 V 8" stroke="#009FA8" strokeWidth="1.8" fill="none" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="#009FA8" strokeWidth="1.5" />
          <line x1="5.2" y1="0" x2="5.2" y2="4" stroke="#11134D" strokeWidth="1" />
          <line x1="10.4" y1="0" x2="10.4" y2="4" stroke="#11134D" strokeWidth="1" />
          <line x1="15.6" y1="0" x2="15.6" y2="5.5" stroke="#009FA8" strokeWidth="1.5" />
          <line x1="20.8" y1="0" x2="20.8" y2="4" stroke="#11134D" strokeWidth="1" />
          <line x1="26" y1="0" x2="26" y2="7" stroke="#009FA8" strokeWidth="1.5" />
        </g>

      </g>
    </svg>
  );
};

export default FolioScene;