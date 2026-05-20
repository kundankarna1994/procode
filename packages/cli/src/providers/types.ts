export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastOptions {
  message: string;
  variant?: ToastVariant;
  duration?: number;
}

export const DEFAULT_DURATION = 20000;
