import { useRef, useCallback, useEffect } from "react";
import type { TextareaRenderable } from "@opentui/core";
import { useRenderer } from "@opentui/react";
import type { KeyBinding } from "@opentui/core";
import { StatusBar } from "./status-bar";
import { CommandMenu } from "./command-menu";
import type { Command } from "./command-menu/types";
import { useCommandMenu } from "./command-menu/use-command-menu";
import { useToast } from "../providers/toast";
import { useKeyboardLayer } from "../providers/keyboard-layer";
import { useDialog } from "../providers/dialog";

interface InputBarProps {
  onSubmit: (text: string) => void;
  disabled?: boolean;
}

export const TEXTAREA_KEY_BINDINGS: KeyBinding[] = [
  {
    name: "return",
    action: "submit",
  },
  {
    name: "enter",
    action: "submit",
  },
  {
    name: "return",
    shift: true,
    action: "newline",
  },
  {
    name: "enter",
    shift: true,
    action: "newline",
  },
];

export function InputBar({ onSubmit, disabled }: InputBarProps) {
  const toast = useToast();
  const textareaRef = useRef<TextareaRenderable | null>(null);
  const onSubmitRef = useRef<() => void>(() => {});
  const renderer = useRenderer();
  const {
    showCommandMenu,
    selectedIndex,
    resolveCommand,
    handleContextChange,
    commandQuery,
    scrollRef,
    setSelectedIndex,
  } = useCommandMenu();

  const { isTopLayer, setResponder } = useKeyboardLayer();

  const dialog = useDialog();

  const handleTextareaContextChange = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    handleContextChange(textarea.plainText);
  }, [handleContextChange]);

  const handleSubmit = useCallback(() => {
    if (disabled) return;
    const textarea = textareaRef.current;
    if (!textarea) return;
    const text = textarea.plainText.trim();
    if (text.length === 0) return;
    onSubmit(text);
    textarea.setText("");
  }, [onSubmit, textareaRef, disabled]);

  const handleCommand = useCallback(
    (command: Command | undefined) => {
      const textarea = textareaRef.current;
      if (!textarea) return;
      if (!command || !textarea) return;
      textarea.setText("");
      if (command.action) {
        command.action({
          exit: () => renderer.destroy(),
          toast,
          dialog,
        });
      } else {
        textarea.insertText(command.value + " ");
      }
    },
    [renderer, textareaRef, toast],
  );

  const handleCommandExecute = useCallback(
    (index: number) => {
      const command = resolveCommand(index);
      handleCommand(command);
    },
    [resolveCommand, handleCommand],
  );

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.onSubmit = () => {
      onSubmitRef.current();
    };
  }, []);

  onSubmitRef.current = () => {
    if (disabled) return;
    if (showCommandMenu) {
      const command = resolveCommand(selectedIndex);
      handleCommand(command);
      return;
    }
    handleSubmit();
  };

  const handleBaseResponder = useCallback(() => {
    if (disabled) return false;
    const textarea = textareaRef.current;
    if (textarea && textarea.plainText.length > 0) {
      textarea.setText("");
      return true;
    }
    return false;
  }, [disabled]);

  useEffect(() => {
    setResponder("base", handleBaseResponder);
    return () => {
      setResponder("base", null);
    };
  }, [isTopLayer, setResponder]);

  return (
    <box width="100%" alignItems="center">
      <box
        width="100%"
        maxWidth={78}
        border={["left"]}
        borderColor="cyan"
        borderStyle="heavy"
      >
        <box
          position="relative"
          justifyContent="center"
          paddingX={2}
          paddingY={1}
          backgroundColor="#1A1A24"
          width="100%"
          gap={1}
        >
          {showCommandMenu && (
            <CommandMenu
              query={commandQuery}
              selectedIndex={selectedIndex}
              scrollRef={scrollRef}
              onSelect={setSelectedIndex}
              onExecute={handleCommandExecute}
            />
          )}
          <textarea
            ref={textareaRef}
            onContentChange={handleTextareaContextChange}
            keyBindings={TEXTAREA_KEY_BINDINGS}
            focused={!disabled && (isTopLayer("base") || isTopLayer("command"))}
            placeholder={`Ask anything... "Fix a bug in the system" `}
          />
          <StatusBar />
        </box>
      </box>
    </box>
  );
}
