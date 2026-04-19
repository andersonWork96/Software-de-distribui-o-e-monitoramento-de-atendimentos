import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success";
type Size = "sm" | "md";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  iconeEsquerda?: ReactNode;
  iconeDireita?: ReactNode;
  carregando?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-flowpay-600 text-white hover:bg-flowpay-700 active:bg-flowpay-800 shadow-sm hover:shadow focus:ring-flowpay-500/30",
  secondary:
    "bg-white text-ink-700 border border-ink-200 hover:bg-ink-50 hover:border-ink-300 shadow-sm focus:ring-ink-300/40",
  ghost:
    "bg-transparent text-ink-600 hover:bg-ink-100 hover:text-ink-800 focus:ring-ink-300/40",
  danger:
    "bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800 shadow-sm focus:ring-rose-500/30",
  success:
    "bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800 shadow-sm focus:ring-emerald-500/30",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs rounded-md gap-1.5",
  md: "px-4 py-2 text-sm rounded-lg gap-2",
};

export function Button({
  variant = "primary",
  size = "md",
  iconeEsquerda,
  iconeDireita,
  carregando,
  children,
  className,
  disabled,
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      disabled={disabled || carregando}
      className={clsx(
        "inline-flex items-center justify-center font-medium transition-all",
        "focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {carregando ? (
        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        iconeEsquerda
      )}
      {children}
      {iconeDireita}
    </button>
  );
}
