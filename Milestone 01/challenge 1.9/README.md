# Vibe vs. Pair Challenge

This challenge involves building the same Task Manager application twice to compare two distinct AI-assisted development workflows: **Vibe Coding** (using generative UI/app tools) and **AI Pair Programming** (using editor-integrated assistants). By the end, you'll have a clear understanding of the strengths and weaknesses of each approach.

## The App You Are Building

You will be building a standalone Task Manager. You must strictly follow the requirements outlined in the [app-spec.md](./app-spec.md) file for both versions.

## Your Folders

- `/vibe-version`: Use this folder for the version built using a "vibe" tool (e.g., Lovable, v0, Google AI Studio Build).
- `/pair-version`: Use this folder for the version built using an AI pair programming assistant (e.g., GitHub Copilot, Cursor).

## Live Deployments

- Vibe version: https://sunny-kelpie-61242a.netlify.app/
- Pair version: https://animated-seahorse-ecddb2.netlify.app/

## Comparison Table

| Dimension          | Vibe Version                                                                                                                                                   | Pair Version                                                                                                                      |
| :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| **Speed**          | Full app generated in ~10–12 minutes with UI, logic, and styling in one go. No manual setup required.                                                          | Took ~40–50 minutes to build step by step (setup, components, logic, testing).                                                    |
| **Control**        | Limited control — tool decided file structure, component names, and logic placement. Some parts (like filter logic) were spread across multiple files.         | Full control — I decided component structure, state management, and logic placement. Every function and variable was intentional. |
| **Code Quality**   | Mixed quality — some components were large (150–200+ lines), with redundant logic and less consistent naming. Harder to follow.                                | Clean and structured — smaller components, clear naming, and better separation of concerns. Easier for another developer to read. |
| **Explainability** | Difficult to explain fully — had to trace through generated hooks and helper functions to understand behavior.                                                 | Easy to explain — I wrote or reviewed every line, so I clearly understood how task state, filtering, and toggling worked.         |
| **Editability**    | Slower to modify — adding or changing features (like filters or task count) required navigating multiple files and understanding generated logic (~20–25 min). | Fast to modify — changes like updating filter logic or UI took ~5–10 minutes since structure was simple and familiar.             |

## When I Would Use Each Tool

**Vibe coding tool for:** quick prototypes or demos — because it generated a complete working UI in under 10–12 minutes, but the code structure was harder to understand and modify later.

**AI pair programming for:** production-level projects or assignments — because I had full control over the code, understood every part of the logic, and could easily debug or extend features like filters and task count.

## Tools Used

- **Vibe tool used:**
- **Pair tool used:**

## How to Submit

1. **PR Link:** [Insert your Pull Request link here]
2. **Video Link:** [Insert your Loom or recorded demo link here]
