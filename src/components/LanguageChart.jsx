export default function LanguageChart({ languages }) {
  if (!languages || languages.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h3 className="text-sm font-semibold text-[#e6edf3] mb-4 uppercase tracking-wide">
        Top Languages
      </h3>
      <div className="space-y-3">
        {languages.map((lang) => (
          <div key={lang.name}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-[#e6edf3] flex items-center gap-2">
                <span
                  className="inline-block w-3 h-3 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                {lang.name}
              </span>
              <span className="text-sm text-[#8b949e] tabular-nums">
                {lang.percentage}%
              </span>
            </div>
            <div className="w-full h-2 bg-[#21262d] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${lang.percentage}%`,
                  backgroundColor: lang.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
