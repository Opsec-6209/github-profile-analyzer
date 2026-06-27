function formatCount(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toLocaleString();
}

function Dot({ color }) {
  return (
    <span
      className="inline-block w-3 h-3 rounded-full flex-shrink-0"
      style={{ backgroundColor: color }}
    />
  );
}

const langColors = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Ruby: "#701516",
  Rust: "#dea584",
  CSS: "#563d7c",
  Shell: "#89e051",
  HTML: "#e34c26",
  C: "#555555",
  "C++": "#f34b7d",
  CSharp: "#178600",
  Go: "#00ADD8",
  Java: "#b07219",
  Perl: "#0298c3",
  Assembly: "#6E4C13",
};

export default function RepoCard({ repo }) {
  return (
    <a
      href={`https://github.com/${repo.name}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-[#161b22] border border-[#30363d] rounded-xl p-5
                 transition-all duration-200 hover:-translate-y-1 hover:border-[#58a6ff]
                 hover:shadow-lg hover:shadow-[#58a6ff]/5"
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-[#58a6ff] font-semibold text-base truncate">
          {repo.name}
        </h4>
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="flex items-center gap-1 text-sm text-[#8b949e]">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.751.751 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
            </svg>
            {formatCount(repo.stars)}
          </span>
          <span className="flex items-center gap-1 text-sm text-[#8b949e]">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878a2.25 2.25 0 10-1.5 0zM3.5 3.25a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zm2.25 10a.75.75 0 01.75.75v.878a2.25 2.25 0 101.5 0v-.878a.75.75 0 01.75-.75h4.5a.75.75 0 010 1.5h-4.5a.75.75 0 00-.75.75v.878a2.25 2.25 0 10-1.5 0v-.878a.75.75 0 00-.75-.75h-4.5a.75.75 0 010-1.5h4.5z" />
            </svg>
            {formatCount(repo.forks)}
          </span>
        </div>
      </div>
      <p className="text-sm text-[#8b949e] mt-2 line-clamp-2 leading-relaxed">
        {repo.description}
      </p>
      <div className="flex items-center gap-2 mt-3">
        <Dot color={langColors[repo.language] || "#8b949e"} />
        <span className="text-xs text-[#8b949e]">{repo.language}</span>
      </div>
    </a>
  );
}
