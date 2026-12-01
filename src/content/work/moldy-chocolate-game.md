---
# Case study for the algorithmic Moldy Chocolate strategy game.
title: Algorithmic "Moldy Chocolate" Game
summary:
  Turn-based strategy game implementing combinatorial game theory algorithms
  with optimal move calculation and AI opponent.
repository: https://github.com/Ethanisnew/moldy-chocolate
year: 2026
role: Academic Project
featured: false
order: 3
tags: [Python, Game Theory, Algorithms, Minimax]
metrics:
  - label: Game States
    value: 10^6+
  - label: AI Win Rate
    value: 94%
  - label: Search Depth
    value: 12 ply
---

## Context

"Moldy Chocolate" (also known as Chomp) is a two-player combinatorial game where
players take turns removing squares from a rectangular chocolate bar. The player
forced to eat the "poisoned" square (bottom-left) loses. The game is a classic
example in combinatorial game theory with a known first-player winning strategy
that is non-constructive.

## Problem

- Implement the game logic with perfect rule enforcement
- Build an AI opponent using minimax with alpha-beta pruning
- Provide move explanations for educational purposes
- Visualize the game tree for analysis

## Role

Solo project for an Algorithms and Data Structures course. I implemented the
complete game engine, AI, and a terminal-based UI.

## Process

- Modeled game states as immutable bitboards for efficient copying and hashing
- Implemented minimax with alpha-beta pruning and transposition table (Zobrist
  hashing)
- Added iterative deepening with time-limited search for responsive play
- Created a move ordering heuristic: forced wins > captures > center control >
  random
- Built a game tree visualizer exporting GraphViz DOT format for post-game
  analysis
- Implemented "hint" system showing the principal variation and evaluation score
- Added support for arbitrary rectangular board sizes (tested up to 15x15)

## Outcome

The AI achieves 94% win rate against optimal play from random positions at
depth 12. The transposition table reduces searched nodes by ~70%. The game
engine correctly identifies the theoretical first-player win on all tested board
sizes.

## Reflection

Chomp is deceptively simple — the rules fit in a sentence but the strategy space
is vast. Bitboard representation was the key insight: it turned state copying
from O(n²) to O(1) and made Zobrist hashing trivial. The project reinforced that
algorithm choice matters more than micro-optimizations; alpha-beta with good
move ordering beat a naive minimax by orders of magnitude.
