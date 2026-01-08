export function getRecommendations(mood: number) {
  if (mood <= 4) {
    return {
      emoji: "😞",
      songs: [
        {
          title: "Samajavaragamana",
          artist: "Sid Sriram",
          spotify_search_url:
            "https://open.spotify.com/search/Samajavaragamana Sid Sriram"
        },
        {
          title: "Inkem Inkem Inkem Kaavaale",
          artist: "Sid Sriram",
          spotify_search_url:
            "https://open.spotify.com/search/Inkem Inkem Inkem Kaavaale Sid Sriram"
        },
        {
          title: "Ee Raathale",
          artist: "Sid Sriram",
          spotify_search_url:
            "https://open.spotify.com/search/Ee Raathale Sid Sriram"
        }
      ],
      activities: [
        { activity: "Deep breathing", reason: "Calms the nervous system" },
        { activity: "Journaling", reason: "Helps process emotions" }
      ]
    };
  }

  if (mood === 5) {
    return {
      emoji: "😐",
      songs: [
        {
          title: "Vachindamma",
          artist: "Sid Sriram",
          spotify_search_url:
            "https://open.spotify.com/search/Vachindamma Sid Sriram"
        },
        {
          title: "Ee Raathale",
          artist: "Sid Sriram",
          spotify_search_url:
            "https://open.spotify.com/search/Ee Raathale Sid Sriram"
        },
        {
          title: "Samajavaragamana",
          artist: "Sid Sriram",
          spotify_search_url:
            "https://open.spotify.com/search/Samajavaragamana Sid Sriram"
        }
      ],
      activities: [
        { activity: "Light stretching", reason: "Keeps body balanced" },
        { activity: "Tea break", reason: "Maintains calm focus" }
      ]
    };
  }

  return {
    emoji: "😄",
    songs: [
      {
        title: "Shake It Off",
        artist: "Taylor Swift",
        spotify_search_url:
          "https://open.spotify.com/search/Shake It Off Taylor Swift"
      },
      {
        title: "Love Story",
        artist: "Taylor Swift",
        spotify_search_url:
          "https://open.spotify.com/search/Love Story Taylor Swift"
      },
      {
        title: "Vachindamma",
        artist: "Sid Sriram",
        spotify_search_url:
          "https://open.spotify.com/search/Vachindamma Sid Sriram"
      }
    ],
    activities: [
      { activity: "Dance", reason: "Boosts dopamine" },
      { activity: "Sing along", reason: "Improves confidence" }
    ]
  };
}
