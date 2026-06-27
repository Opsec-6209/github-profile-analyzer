import { useState } from "react";
import { useGitHubProfile } from "./hooks/useGitHubProfile.js";
import SearchBar from "./components/SearchBar.jsx";
import ProfileCard from "./components/ProfileCard.jsx";
import LanguageChart from "./components/LanguageChart.jsx";
import RepoGrid from "./components/RepoGrid.jsx";

export default function App() {
  const [username, setUsername] = useState("");
  const [submitted, setSubmitted] = useState("");
  const { profile, loading, error, refetch } = useGitHubProfile(submitted);

  const handleSearch = (value) => {
    if (value.trim()) {
      setSubmitted(value);
    }
  };

  const handleQuickSearch = (name) => {
    setUsername(name);
    setSubmitted(name);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3]">
      <header className="border-b border-[#30363d] bg-[#161b22]">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <svg
            className="w-8 h-8 fill-white"
            viewBox="0 0 16 16"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.7-.01-1.28-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 012-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          <h1 className="text-lg font-semibold">GitHub Profile Analyzer</h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <SearchBar onSearch={handleSearch} loading={loading} />

        {!submitted && !profile && (
          <div className="text-center space-y-4">
            <p className="text-[#8b949e]">
              Try searching for one of these developers:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {["torvalds", "gaearon", "yyx990803", "mojombo"].map((name) => (
                <button
                  key={name}
                  onClick={() => handleQuickSearch(name)}
                  className="px-4 py-2 rounded-full bg-[#21262d] border border-[#30363d]
                             text-[#58a6ff] text-sm hover:border-[#58a6ff] hover:bg-[#1c2128]
                             transition-all duration-200"
                >
                  @{name}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && !profile && (
          <div className="flex flex-col items-center gap-3 py-12">
            <svg
              className="animate-spin w-8 h-8 text-[#58a6ff]"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <p className="text-[#8b949e]">Fetching profile...</p>
          </div>
        )}

        {error && (
          <div className="max-w-2xl mx-auto bg-[#da3633]/10 border border-[#da3633]/30 rounded-lg p-4 text-[#da3633] text-sm text-center">
            {error}
          </div>
        )}

        {profile && (
          <>
            <ProfileCard profile={profile} />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 max-w-2xl mx-auto lg:max-w-4xl">
              <LanguageChart languages={profile.languages} />
              <RepoGrid repos={profile.repos} />
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-[#30363d] mt-12 py-6 text-center text-sm text-[#484f58]">
        Built with React + Tailwind CSS &middot; Simulated GitHub API
      </footer>
    </div>
  );
}
