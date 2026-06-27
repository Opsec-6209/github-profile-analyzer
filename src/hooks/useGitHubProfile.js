import { useState, useEffect, useCallback } from "react";
import { getMockProfile } from "../data/mockData.js";

export function useGitHubProfile(username) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(() => {
    const trimmed = username.trim();
    if (!trimmed) {
      setProfile(null);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        const data = getMockProfile(trimmed);
        setProfile(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch profile. Please try again.");
        setLoading(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [username]);

  useEffect(() => {
    const cleanup = fetchProfile();
    return cleanup;
  }, [fetchProfile]);

  return { profile, loading, error, refetch: fetchProfile };
}
