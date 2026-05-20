import type { Command } from "./types";

export const COMMANDS: Command[] = [
  {
    name: "new",
    description: "Start a new conversation",
    value: "/new",
    action: (ctx) => {
      ctx.toast.show({
        message: "Starting new conversation...",
      });
    },
  },
  {
    name: "agents",
    description: "Switch agents",
    value: "/agents",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select Mode",
        children: <text>Agent Selection Coming Soon....</text>,
      });
    },
  },
  {
    name: "models",
    description: "Select AI Model for generation",
    value: "/models",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select Mode",
        children: <text>Model Selection Coming Soon....</text>,
      });
    },
  },
  {
    name: "sessions",
    description: "Browse past sessions",
    value: "/session",
    action: (ctx) => {
      ctx.toast.show({
        message: "Loading sessions...",
      });
    },
  },
  {
    name: "theme",
    description: "Switch theme",
    value: "/theme",
    action: (ctx) => {
      ctx.toast.show({
        message: "Switching theme...",
      });
    },
  },
  {
    name: "login",
    description: "Sign in with your browser",
    value: "/login",
    action: (ctx) => {
      ctx.toast.show({
        message: "Opening browser to sign in...",
      });
    },
  },
  {
    name: "logout",
    description: "Sign out of your account",
    value: "/logout",
    action: (ctx) => {
      ctx.toast.show({
        message: "Signing out...",
      });
    },
  },
  {
    name: "upgrade",
    description: "Upgrade to a paid plan",
    value: "/upgrade",
    action: (ctx) => {
      ctx.toast.show({
        message: "Opening browser to upgrade...",
      });
    },
  },
  {
    name: "usage",
    description: "View usage and billing information",
    value: "/usage",
    action: (ctx) => {
      ctx.toast.show({
        message: "Loading usage information...",
      });
    },
  },
  {
    name: "settings",
    description: "Configure application settings",
    value: "/settings",
    action: (ctx) => {
      ctx.toast.show({
        message: "Opening settings...",
      });
    },
  },

  {
    name: "exit",
    description: "Quit the application",
    value: "/exit",
    action: (ctx) => {
      ctx.toast.show({
        message: "Exiting application...",
      });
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
