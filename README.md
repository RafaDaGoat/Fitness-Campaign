# MOVE BEYOND — 30 Days to Unstoppable

A responsive, interactive landing page and campaign website for the **MOVE BEYOND** 30-day fitness movement.

## Features
- **Interactive 8-Day Kickoff Tracker:** Filter sessions by *Strength*, *Cardio*, *Mobility*, or *Recovery* and click cards to track completion progress.
- **Fuel & Hydration Estimator:** Switch between Imperial (`lbs`/`in`) and Metric (`kg`/`cm`) units to calculate BMI, daily calories, protein targets, and hydration goals.
- **Challenger Pass Generator:** Choose a campaign focus, generate an instant challenger pass, and copy a shareable pledge.

## Project Structure
```text
├── .github/
│   └── workflows/
│       └── pages.yml          # GitHub Actions workflow for GitHub Pages deployment
├── assets/
│   ├── css/
│   │   └── styles.css         # Custom neon glow, gradient borders, and typography styles
│   └── js/
│       └── script.js          # Interactive tracker, fuel calculator, and pass generator
├── .gitignore                 # Standard OS and editor ignores
├── LICENSE                    # MIT License
├── README.md                  # Repository documentation
└── index.html                 # Main entry point (required at root for GitHub Pages)
```

## Deploying to GitHub Pages
1. Extract this ZIP archive and push the contents to the root of your GitHub repository (`main` branch).
2. Go to **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **GitHub Actions** (or **Deploy from a branch** → `main` / `/ (root)`).
4. Your site will automatically publish at `https://<your-username>.github.io/<repo-name>/`.
