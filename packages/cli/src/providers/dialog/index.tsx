import {
  createContext,
  useContext,
  useState,
  useCallback,
  Children,
} from "react";
import type { ReactNode } from "react";
import type { DialogConfig } from "./types";
import { TextAttributes, RGBA } from "@opentui/core";
import { useKeyboardLayer } from "../keyboard-layer";
import { useKeyboard, useTerminalDimensions } from "@opentui/react";

export type DialogContextValue = {
  open: (config: DialogConfig) => void;
  close: () => void;
};

const DialogContext = createContext<DialogContextValue | null>(null);

export function useDialog(): DialogContextValue {
  const value = useContext(DialogContext);
  if (!value) {
    throw new Error("useDialog must be used within a DialogProvider");
  }
  return value;
}

export function DialogProvider({ children }: { children: ReactNode }) {
  const [currentDialog, setCurrentDialog] = useState<DialogConfig | null>(null);
  const { push, pop } = useKeyboardLayer();

  const close = useCallback(() => {
    setCurrentDialog(null);
    pop("dialog");
  }, [pop]);

  const open = useCallback(
    (config: DialogConfig) => {
      setCurrentDialog(config);
      push("dialog", () => {
        close();
        return true;
      });
    },
    [close, push],
  );

  return (
    <DialogContext.Provider value={{ open, close }}>
      {children}
      <Dialog currentDialog={currentDialog} close={close} />
    </DialogContext.Provider>
  );
}

function Dialog({
  currentDialog,
  close,
}: {
  currentDialog: DialogConfig | null;
  close: () => void;
}) {
  const { isTopLayer } = useKeyboardLayer();
  const dimensions = useTerminalDimensions();
  useKeyboard((key) => {
    if (!currentDialog || !isTopLayer("dialog")) return;
    if (key.name === "escape") {
      key.preventDefault();
      close();
    }
  });

  if (!currentDialog) return null;

  return (
    <box
      position="absolute"
      left={0}
      top={0}
      width={dimensions.width}
      height={dimensions.height}
      justifyContent="center"
      alignItems="center"
      backgroundColor={RGBA.fromInts(0, 0, 0, 150)}
      zIndex={100}
      onMouseDown={(e) => close()}
    >
      <box
        width={Math.min(60, dimensions.width - 4)}
        height="auto"
        backgroundColor="#1A1A24"
        paddingX={4}
        paddingY={1}
        flexDirection="column"
        gap={1}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <box
          paddingBottom={1}
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <text attributes={TextAttributes.BOLD}>{currentDialog.title}</text>
          <text attributes={TextAttributes.DIM} onMouseDown={close}>
            &times;
          </text>
        </box>
        <box flexGrow={1}>{currentDialog.children}</box>
      </box>
    </box>
  );
}
