# hardai.dev

Personal site for Alimhan Nurekenov: case studies for robotics hiring in the EU.

Domain: **https://hardai.dev** — attach this GitHub repo in Vercel. Until that is done, the domain may still show an older placeholder.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Positioning and metrics |
| `/work` | Case index |
| `/work/ros2-perception-target` | Full pick-cell case (tables, policy, gaps) |
| `/work/ros2-perception-target/cell` | Interactive 3D explainer |
| `/work/ros2-perception-target/eval` | Dual-viewport eval HUD (sim + RViz, real series only) |
| `/work/cell-gym` | Gymnasium / MuJoCo plant |
| `/work/cell-gym/eval` | Same HUD, cell-gym kicker |
| `/work/ppo-pick` | PPO 400k steps, 0/20 place |
| `/method` | What goes public vs not |
| `/method/policy` | Classical vs learned contract |
| `/method/research` | Papers/tools actually used |
| `/about` | CV facts only |
| `/contact` | Email / LinkedIn / GitHub |
| `/legal` | Operator, privacy, no first-party tracking |

## Local

```bash
npm install
npm run dev
```

## Vercel + domain

1. [vercel.com/new](https://vercel.com/new) → import `Ailmhan/hardai-dev`.
2. Framework: Next.js. Build `next build`. Output default.
3. Project → Settings → Domains → add `hardai.dev` and `www.hardai.dev`.
4. If the domain is already on another Vercel project, point it at this one and remove the empty placeholder.

Repos: https://github.com/Ailmhan/ros2-perception-target (perception) and https://github.com/Ailmhan/cell-gym (env + PPO).

## Copy rules

Facts only from the December 2026 CV, the ROS README, and cell-gym `results/*.json`. PPO was trained: quote algo, steps, return, 0/20 place. No production policy. No commissioned cell. Sponsorship and relocate stay on the page. Do not backdate git.
