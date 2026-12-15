const words = [
  "Strength",
  "Conditioning",
  "Personal training",
  "Group classes",
  "Mobility",
  "Boxing",
];

export function Ticker() {
  return (
    <div
      data-ticker
      className="overflow-hidden border-y border-ink bg-ink py-3 text-paper"
      aria-hidden="true"
    >
      <div data-ticker-skew className="will-change-transform">
        <div className="marquee-track flex w-max">
          {/* Enough copies that one half of the track always fills the widest
              screen; the loop shifts by exactly one half. */}
          {[0, 1, 2, 3, 4, 5].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {words.map((word) => (
                <span key={`${copy}-${word}`} className="flex items-center">
                  <span className="label-face px-6 text-sm">{word}</span>
                  <span className="h-2 w-2 bg-brick" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
