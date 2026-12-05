import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Exclude generated output and local worktree copies.
    exclude: ["**/node_modules/**", "**/dist/**", "**/.claude/worktrees/**"],
    // Several suites drive real tmux sessions and look up live processes with pgrep:
    // running files in parallel lets one suite see another suite's fake agents.
    fileParallelism: false,
  },
});
