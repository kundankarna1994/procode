import type { Command } from "./types";

export const COMMANDS: Command[] = [
  {
    name: "new",
    description: "Start a new conversation",
    value: "/new",
  },
  {
    name: "agents",
    description: "Switch agents",
    value: "/agents",
  },
  {
    name: "models",
    description: "Select AI Model for generation",
    value: "/models",
  },
  {
    name: "sessions",
    description: "Browse past sessions",
    value: "/session",
  },
  {
    name: "theme",
    description: "Switch theme",
    value: "/theme",
  },
  {
    name: "login",
    description: "Sign in with your browser",
    value: "/login",
  },
  {
    name: "logout",
    description: "Sign out of your account",
    value: "/logout",
  },
  {
    name: "upgrade",
    description: "Upgrade to a paid plan",
    value: "/upgrade",
  },
  {
    name: "usage",
    description: "View usage and billing information",
    value: "/usage",
  },
  {
    name: "settings",
    description: "Configure application settings",
    value: "/settings",
  },

  {
    name: "exit",
    description: "Quit the application",
    value: "/exit",
    action: (ctx) => {
      ctx.exit();
    },
  },
];

export function Commands() {
  return (
    <box>
      <text>Commands</text>
    </box>
  );
}
