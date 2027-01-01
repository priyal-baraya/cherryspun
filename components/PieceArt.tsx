import Image from "next/image";
import type { Art, ArtKind, Piece } from "@/lib/types";

// Drawings that stand in for brand photos. Each takes its colours from the piece.
type Colours = Omit<Art, "kind">;
type Drawing = {
  viewBox: string;
  draw: (c: Colours) => React.ReactNode;
};

const DRAWINGS: Record<ArtKind, Drawing> = {
  shirt: {
    viewBox: "0 0 260 230",
    draw: (c) => (
      <>
        <path d="M98 22 L162 22 C180 28 200 34 212 42 C226 80 238 130 246 186 L214 194 C208 160 200 130 192 106 C192 150 194 185 196 218 L64 218 C66 185 68 150 68 106 C60 130 52 160 46 194 L14 186 C22 130 34 80 48 42 C60 34 80 28 98 22 Z" fill={c.main} />
        <path d="M68 106 C76 130 78 170 74 218 L64 218 C66 185 68 150 68 106 Z M192 106 C184 130 182 170 186 218 L196 218 C194 185 192 150 192 106 Z M30 120 C34 142 36 168 36 191 L46 194 C50 172 56 146 64 118 C54 130 44 140 30 120 Z M230 120 C226 142 224 168 224 191 L214 194 C210 172 204 146 196 118 C206 130 216 140 230 120 Z M98 22 C112 31 148 31 162 22 L130 52 Z" fill={c.shade} />
        <path d="M98 22 L130 52 L110 80 L88 30 Z M162 22 L130 52 L150 80 L172 30 Z" fill={c.main} stroke={c.detail} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M130 52 L130 218 M17 172 L48 180 M243 172 L212 180" fill="none" stroke={c.detail} strokeWidth="1.5" />
        <g fill={c.detail}>
        <circle cx="136" cy="84" r="2.6" />
        <circle cx="136" cy="116" r="2.6" />
        <circle cx="136" cy="148" r="2.6" />
        <circle cx="136" cy="180" r="2.6" />
        </g>
      </>
    ),
  },
  bag: {
    viewBox: "0 0 150 150",
    draw: (c) => (
      <>
        <path d="M28 76 C26 2 124 2 122 76" fill="none" stroke={c.detail} strokeWidth="11" />
        <path d="M28 76 C26 2 124 2 122 76" fill="none" stroke={c.main} strokeWidth="6.5" />
        <path d="M14 72 L136 72 C142 110 130 140 104 140 L46 140 C20 140 8 110 14 72 Z" fill={c.main} stroke={c.detail} strokeWidth="2.5" />
        <path d="M18 84 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0" fill="none" stroke={c.shade} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M24 97 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0" fill="none" stroke={c.shade} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M18 110 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0" fill="none" stroke={c.shade} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M24 123 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0 q6 9 12 0" fill="none" stroke={c.shade} strokeWidth="2.6" strokeLinecap="round" />
      </>
    ),
  },
  trousers: {
    viewBox: "0 0 200 320",
    draw: (c) => (
      <>
        <path d="M58 8 L142 8 L146 30 C154 110 166 210 174 310 L106 312 C106 230 104 150 101 96 L99 96 C96 150 94 230 94 312 L26 310 C34 210 46 110 54 30 Z" fill={c.main} />
        <path d="M79 30 C80 130 76 230 70 311 L56 311 C66 220 76 120 79 30 Z M121 30 C120 130 124 230 130 311 L144 311 C134 220 124 120 121 30 Z M101 96 C104 150 106 230 106 312 L115 312 C114 220 110 140 101 96 Z M99 96 C96 150 94 230 94 312 L86 312 C87 220 91 140 99 96 Z" fill={c.shade} />
        <path d="M54 30 L146 30 M100 8 L100 96 M64 31 L53 76 M136 31 L147 76" fill="none" stroke={c.detail} strokeWidth="1.6" />
        <circle cx="107" cy="19" r="2.8" fill={c.detail} />
      </>
    ),
  },
  vest: {
    viewBox: "0 0 180 220",
    draw: (c) => (
      <>
        <path d="M54 10 L72 10 L90 92 L108 10 L126 10 C130 46 144 66 158 76 L156 190 L112 190 L90 212 L68 190 L24 190 L22 76 C36 66 50 46 54 10 Z" fill={c.main} />
        <path d="M22 76 C34 100 34 150 32 190 L24 190 Z M158 76 C146 100 146 150 148 190 L156 190 Z" fill={c.shade} />
        <path d="M90 92 L90 212 M38 146 L68 142 M112 142 L142 146 M72 10 L90 92 L108 10" fill="none" stroke={c.detail} strokeWidth="2" />
        <g fill={c.detail}>
        <circle cx="97" cy="112" r="3" />
        <circle cx="97" cy="136" r="3" />
        <circle cx="97" cy="160" r="3" />
        <circle cx="97" cy="184" r="3" />
        </g>
      </>
    ),
  },
  jeans: {
    viewBox: "0 0 180 300",
    draw: (c) => (
      <>
        <path d="M44 10 L136 10 C142 50 146 90 144 130 C146 190 158 245 172 288 L102 292 C100 230 96 160 91 104 L89 104 C84 160 80 230 78 292 L8 288 C22 245 34 190 36 130 C34 90 38 50 44 10 Z" fill={c.main} stroke={c.shade} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M42 27 L138 27 M90 27 L90 104 M58 10 L58 27 M122 10 L122 27" fill="none" stroke={c.shade} strokeWidth="2" />
        <path d="M45 31 C48 50 60 58 76 58 L78 31 M135 31 C132 50 120 58 104 58 L102 31 M96 31 L96 62 C96 74 92 80 90 82 M46 130 C44 190 32 245 19 282 M134 130 C136 190 148 245 161 282 M12 280 L77 284 M168 280 L103 284" fill="none" stroke={c.detail} strokeWidth="1.8" strokeDasharray="5 3.5" />
        <circle cx="90" cy="18.5" r="3.6" fill={c.detail} />
      </>
    ),
  },
  scarf: {
    viewBox: "0 0 120 190",
    draw: (c) => (
      <>
        <path fillRule="evenodd" d="M58 44 C16 36 12 8 60 6 C108 8 102 36 58 44 Z M58 33 C38 29 34 16 60 15 C86 16 80 29 58 33 Z" fill={c.main} />
        <path d="M60 44 L112 148 L82 170 L56 52 Z" fill={c.shade} />
        <path d="M54 42 L18 166 L52 182 L66 50 Z" fill={c.main} />
        <path d="M23 150 L55 164 M79 156 L105 136" stroke={c.detail} strokeWidth="3" />
        <g fill={c.detail}>
        <circle cx="54" cy="70" r="2.2" />
        <circle cx="47" cy="88" r="2.2" />
        <circle cx="56" cy="100" r="2.2" />
        <circle cx="40" cy="110" r="2.2" />
        <circle cx="50" cy="124" r="2.2" />
        <circle cx="33" cy="132" r="2.2" />
        <circle cx="45" cy="146" r="2.2" />
        <circle cx="70" cy="70" r="2.2" />
        <circle cx="78" cy="90" r="2.2" />
        <circle cx="74" cy="108" r="2.2" />
        <circle cx="88" cy="108" r="2.2" />
        <circle cx="84" cy="126" r="2.2" />
        <circle cx="98" cy="134" r="2.2" />
        </g>
        <rect x="48" y="36" width="22" height="18" rx="7" fill={c.main} stroke={c.shade} strokeWidth="2" />
      </>
    ),
  },
  tee: {
    viewBox: "0 0 200 160",
    draw: (c) => (
      <>
        <path d="M62 18 C78 36 122 36 138 18 L158 24 L190 66 L164 84 L150 68 C146 95 148 125 152 150 L48 150 C52 125 54 95 50 68 L36 84 L10 66 L42 24 Z" fill={c.main} stroke={c.shade} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M62 18 C78 46 122 46 138 18 M16 61 L41 79 M184 61 L159 79 M49 143 L151 143 M50 68 L46 50 M150 68 L154 50" fill="none" stroke={c.shade} strokeWidth="2" strokeLinecap="round" />
        {!c.plain && <path d="M100 66 C105 82 109 86 125 91 C109 96 105 100 100 116 C95 100 91 96 75 91 C91 86 95 82 100 66 Z" fill={c.detail} />}
      </>
    ),
  },
  skirt: {
    viewBox: "0 0 200 260",
    draw: (c) => (
      <>
        <path d="M62 8 L138 8 L142 28 C158 90 176 170 188 238 C140 256 60 256 12 238 C24 170 42 90 58 28 Z" fill={c.main} />
        <path d="M78 28 C74 110 62 190 48 246 L72 250 C80 190 84 110 84 28 Z M120 28 C124 110 136 190 150 247 L128 250 C120 190 114 110 114 28 Z" fill={c.shade} />
        <path d="M58 28 L142 28 M16 226 C64 243 136 243 184 226" fill="none" stroke={c.detail} strokeWidth="2" />
      </>
    ),
  },
  dress: {
    viewBox: "0 0 200 300",
    draw: (c) => (
      <>
        <path d="M71 48 L79 8 M129 48 L121 8" fill="none" stroke={c.main} strokeWidth="6" />
        <path d="M68 44 C78 54 92 56 100 48 C108 56 122 54 132 44 C136 66 134 92 128 112 C146 170 164 232 174 284 C130 298 70 298 26 284 C36 232 54 170 72 112 C66 92 64 66 68 44 Z" fill={c.main} />
        <path d="M84 115 C80 180 66 240 56 291 L75 294 C84 240 90 180 90 116 Z M116 115 C120 180 134 240 144 291 L125 294 C116 240 110 180 110 116 Z M68 44 C66 66 66 92 72 112 L78 114 C73 92 72 70 74 49 Z M132 44 C134 66 134 92 128 112 L122 114 C127 92 128 70 126 49 Z" fill={c.shade} />
        <path d="M72 112 C90 118 110 118 128 112 M29 274 C72 287 128 287 171 274" fill="none" stroke={c.detail} strokeWidth="1.8" />
      </>
    ),
  },
};

type Props = {
  piece: Piece;
  /** Describes the photo. Leave out where the piece's name is right beside it. */
  alt?: string;
  /** How wide the photo appears, so phones don't load desktop sizes. */
  sizes?: string;
};

/** The brand's photo, or a drawing for a sample piece. */
export function PieceArt({ piece, alt = "", sizes = "(min-width: 960px) 25vw, 50vw" }: Props) {
  if (piece.photo) {
    const { src, width, height } = piece.photo;
    return <div className="art"><Image src={src} alt={alt} width={width} height={height} sizes={sizes} /></div>;
  }
  const { viewBox, draw } = DRAWINGS[piece.art.kind];
  return (
    <div className="art">
      <svg aria-hidden="true" viewBox={viewBox}>
        {draw(piece.art)}
      </svg>
    </div>
  );
}
