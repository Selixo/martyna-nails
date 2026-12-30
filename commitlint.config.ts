import type { UserConfig } from "@commitlint/types";

// Only humans commit: the no-ai-coauthor rule rejects trailers
// that add an AI tool as a co-author.
const config: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  plugins: [
    {
      rules: {
        "no-ai-coauthor": ({ raw }) => {
          const hit = /co-authored-by:.*(claude|anthropic|copilot|cursor|openai|gemini)/i.test(
            raw ?? "",
          );
          return [!hit, "Remove the AI tool Co-Authored-By trailer"];
        },
      },
    },
  ],
  rules: {
    "no-ai-coauthor": [2, "always"],
    "scope-enum": [
      1,
      "always",
      ["site", "creator", "booking", "auth", "account", "admin", "db", "ui", "ci", "deps", "docs"],
    ],
    "subject-case": [0],
  },
};

export default config;
