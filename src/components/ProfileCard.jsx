import { getAvatar } from "../data/mockData.js";

function Stat({ label, value }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-2xl font-bold text-[#e6edf3]">
        {value.toLocaleString()}
      </span>
      <span className="text-sm text-[#8b949e]">{label}</span>
    </div>
  );
}

export default function ProfileCard({ profile }) {
  if (!profile) return null;

  const avatar = getAvatar(profile.username);

  return (
    <div
      className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 w-full max-w-2xl mx-auto
                  flex flex-col sm:flex-row items-center sm:items-start gap-6"
    >
      <img
        src={avatar}
        alt={`${profile.username} avatar`}
        className="w-24 h-24 rounded-full ring-2 ring-[#30363d] flex-shrink-0"
      />
      <div className="flex flex-col items-center sm:items-start flex-1 min-w-0">
        <h2 className="text-2xl font-semibold text-[#e6edf3]">{profile.name}</h2>
        <a
          href={`https://github.com/${profile.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg text-[#58a6ff] hover:underline mt-0.5"
        >
          @{profile.username}
        </a>
        <p className="text-[#8b949e] mt-3 text-center sm:text-left leading-relaxed">
          {profile.bio}
        </p>
        <div className="flex flex-wrap gap-6 mt-4 justify-center sm:justify-start">
          <Stat label="followers" value={profile.followers} />
          <Stat label="following" value={profile.following} />
          <Stat label="repos" value={profile.publicRepos} />
        </div>
      </div>
    </div>
  );
}
