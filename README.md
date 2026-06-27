# GitHub Profile Analyzer

A developer-focused tool to explore GitHub user profiles with simulated data. Built with React and Tailwind CSS.

## Features

- **Profile Search** -- Look up any GitHub username with a simulated API response
- **User Stats** -- Display avatar, name, bio, followers, following, and public repos
- **Language Breakdown** -- Visual progress bars showing top languages by percentage
- **Repository Grid** -- Top repositories with star count, fork count, and language indicators

## Tech Stack

- [React](https://react.dev/) (Vite)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Simulated mock data (no real API calls)

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Build

```bash
npm run build
```

Outputs to the `dist/` directory.

## Mock Profiles

Try searching for these usernames to see pre-built profiles:

- **torvalds** -- Linus Torvalds
- **gaearon** -- Dan Abramov
- **yyx990803** -- Evan You
- **mojombo** -- Tom Preston-Werner

Any other username returns a randomized generic profile.
