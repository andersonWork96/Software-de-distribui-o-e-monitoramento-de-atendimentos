import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface CampoProps {
  rotulo?: string;
  obrigatorio?: boolean;
  hint?: string;
  erro?: string;
  children: ReactNode;
}

export function Campo({ rotulo, obrigatorio, hint, erro, children }: CampoProps) {
  return (
    <label className="block">
      {rotulo && (
        <span className="label block mb-1.5">
          {rotulo}
          {obrigatorio && <span className="text-rose-500 ml-0.5">*</span>}
        </span>
      )}
      {children}
      {hint && !erro && <span className="text-xs text-ink-400 mt-1 block">{hint}</span>}
      {erro && <span className="text-xs text-rose-600 mt-1 block">{erro}</span>}
    </label>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`input ${props.className ?? ""}`} />;
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <select
        {...rest}
        className="input appearance-none cursor-pointer pr-9 w-full bg-white"
      >
        {children}
      </select>
      <ChevronDown
        size={15}
        strokeWidth={2.5}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 pointer-events-none"
      />
    </div>
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`input resize-none ${props.className ?? ""}`} />;
}
