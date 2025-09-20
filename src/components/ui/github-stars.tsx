"use client";

import { useState, useEffect } from "react";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GitHubStarsProps {
  repo: string;
}

export function GitHubStars({ repo }: GitHubStarsProps) {
  const [stars, setStars] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStars() {
      try {
        const response = await fetch(`https://api.github.com/repos/${repo}`, {
          headers: {
            'Accept': 'application/vnd.github.v3+json',
          },
          // Add timeout to prevent hanging
          signal: AbortSignal.timeout(5000),
        });

        if (response.ok) {
          const data = await response.json();
          setStars(data.stargazers_count);
        } else {
          // Handle API errors gracefully (rate limiting, etc.)
          console.warn(`GitHub API responded with status ${response.status} for repo ${repo}`);
        }
      } catch (error) {
        // Silently handle errors to avoid console spam
        if (error instanceof Error && error.name !== 'AbortError') {
          console.warn("GitHub stars fetch failed:", error.message);
        }
        // Set to null to show fallback
        setStars(null);
      } finally {
        setLoading(false);
      }
    }

    if (repo) {
      fetchStars();
    } else {
      setLoading(false);
    }
  }, [repo]);

  const formatStars = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <Button variant="outline" size="sm" asChild>
      <a
        href={`https://github.com/${repo}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2"
      >
        <Github className="h-4 w-4" />
        {loading ? "..." : stars !== null ? formatStars(stars) : "★"}
      </a>
    </Button>
  );
}