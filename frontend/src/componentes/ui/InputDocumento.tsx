import { forwardRef, useEffect, useState } from "react";
import type { InputHTMLAttributes } from "react";
import {
  apenasNumeros,
  detectarTipo,
  mascaraDocumento,
  validarDocumento,
} from "../../utils/documento";

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value: string;
  onChange: (valorMascarado: string, valido: boolean) => void;
  obrigatorio?: boolean;
  onValidacao?: (valido: boolean, erro: string | null) => void;
}

export const InputDocumento = forwardRef<HTMLInputElement, Props>(function InputDocumento(
  { value, onChange, obrigatorio, onValidacao, ...rest },
  ref
) {
  const [tocado, setTocado] = useState(false);

  const digitos = apenasNumeros(value);
  const tipo = detectarTipo(value);
  const vazio = digitos.length === 0;
  const incompleto = !vazio && digitos.length !== 11 && digitos.length !== 14;
  const invalido = !vazio && !incompleto && !validarDocumento(value);

  let erro: string | null = null;
  if (obrigatorio && vazio) erro = "Documento e obrigatorio";
  else if (incompleto) erro = "Informe um CPF (11) ou CNPJ (14 digitos)";
  else if (invalido) erro = `${tipo} invalido`;

  const valido = erro == null;

  useEffect(() => {
    onValidacao?.(valido, tocado ? erro : null);
  }, [valido, erro, tocado, onValidacao]);

  return (
    <div>
      <input
        ref={ref}
        {...rest}
        value={value}
        onChange={(e) => {
          const mascarado = mascaraDocumento(e.target.value);
          onChange(mascarado, valido);
        }}
        onBlur={(e) => {
          setTocado(true);
          rest.onBlur?.(e);
        }}
        inputMode="numeric"
        maxLength={18}
        className={`input ${
          tocado && erro
            ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
            : ""
        } ${rest.className ?? ""}`}
        placeholder={rest.placeholder ?? "000.000.000-00"}
      />
      <div className="flex items-center justify-between mt-1">
        <span className="text-[11px] text-ink-400">
          {tipo ? `${tipo} detectado` : "Aceita CPF ou CNPJ"}
        </span>
        {tocado && erro && (
          <span className="text-[11px] text-rose-600 font-medium">{erro}</span>
        )}
      </div>
    </div>
  );
});
