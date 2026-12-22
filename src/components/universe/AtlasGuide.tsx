import { AtlasButton } from "./design/AtlasAtoms";

type Landmark<Id extends string> = { id: Id; label: string; x: number; y: number };

const contours = [
  "M-30 42C38 93 92 67 141 36S240-4 289 29s86 18 128-3 76-3 100 16",
  "M-26 63C43 111 100 85 151 53S238 11 286 44s89 20 135-3 76 0 100 19",
  "M-30 87C43 130 101 106 160 67s87-38 128-9 88 22 133-2 79 3 100 23",
  "M-30 110C37 149 108 123 170 82s80-35 121-7 87 20 132-6 77 11 98 28",
  "M-31 134C36 168 110 145 178 97s75-30 115-5 87 17 130-8 77 13 98 30",
  "M-30 156C34 190 125 160 185 114s69-27 110-4 85 13 127-12 77 13 98 29",
  "M-30 181C44 210 133 171 188 134s67-27 107-8 85 14 129-15 77 16 98 32",
  "M-30 204C51 231 134 188 190 153s65-25 103-8 87 11 130-20 79 16 99 32",
  "M-30 226C52 249 132 208 192 174s66-27 99-12 86 11 133-21 78 16 99 32",
  "M-20 246C57 267 136 226 199 192s64-25 96-13 87 9 132-22 77 18 101 34",
];

export default function AtlasGuide<Id extends string>({
  entries,
  current,
  onSelect,
}: {
  entries: readonly Landmark<Id>[];
  current: Landmark<Id>;
  onSelect: (id: Id) => void;
}) {
  return (
    <div className="atlas__guide">
      <div className="atlas__landscape" aria-hidden="true">
        <svg viewBox="0 0 480 220" focusable="false" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="atlas-light">
              <stop stopColor="currentColor" stopOpacity=".33" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g className="atlas__contours">{contours.map((path) => <path key={path} d={path} />)}</g>
          <path className="atlas__trail" d="M90 159C137 145 163 87 243 89s112 24 142 46" />
          {entries.map(({ id, x, y }) => <circle key={id} className="atlas__marker" cx={x} cy={y} r="3.3" />)}
          <g className="atlas__locator" transform={`translate(${current.x} ${current.y})`}>
            <circle r="43" fill="url(#atlas-light)" />
            <circle r="12" className="atlas__ring" />
            <circle r="4.8" className="atlas__pin" />
          </g>
        </svg>
      </div>
      <div className="atlas__choices" role="group" aria-label="Explore the work">
        {entries.map(({ id, label }) => (
          <AtlasButton key={id} variant="landmark" aria-pressed={current.id === id} aria-controls="atlas-detail" onClick={() => onSelect(id)}>
            {label}
          </AtlasButton>
        ))}
      </div>
    </div>
  );
}
