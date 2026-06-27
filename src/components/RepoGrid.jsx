import RepoCard from "./RepoCard.jsx";

export default function RepoGrid({ repos }) {
  if (!repos || repos.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h3 className="text-sm font-semibold text-[#e6edf3] mb-4 uppercase tracking-wide">
        Top Repositories
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
}
