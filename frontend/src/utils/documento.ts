export type TipoDocumento = "CPF" | "CNPJ" | null;

export function apenasNumeros(valor: string): string {
  return valor.replace(/\D/g, "");
}

export function detectarTipo(valor: string): TipoDocumento {
  const digitos = apenasNumeros(valor);
  if (digitos.length === 11) return "CPF";
  if (digitos.length === 14) return "CNPJ";
  return null;
}

export function mascaraDocumento(valor: string): string {
  const d = apenasNumeros(valor).slice(0, 14);
  if (d.length <= 11) {
    return d
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }
  return d
    .replace(/(\d{2})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}

export function validarCPF(valor: string): boolean {
  const cpf = apenasNumeros(valor);
  if (cpf.length !== 11) return false;
  if (/^(\d)\1+$/.test(cpf)) return false;

  const calc = (base: string, pesoInicial: number) => {
    let soma = 0;
    for (let i = 0; i < base.length; i++) {
      soma += parseInt(base[i], 10) * (pesoInicial - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  const dv1 = calc(cpf.slice(0, 9), 10);
  const dv2 = calc(cpf.slice(0, 10), 11);
  return dv1 === parseInt(cpf[9], 10) && dv2 === parseInt(cpf[10], 10);
}

export function validarCNPJ(valor: string): boolean {
  const cnpj = apenasNumeros(valor);
  if (cnpj.length !== 14) return false;
  if (/^(\d)\1+$/.test(cnpj)) return false;

  const calc = (base: string, pesos: number[]) => {
    const soma = base
      .split("")
      .reduce((acc, d, i) => acc + parseInt(d, 10) * pesos[i], 0);
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };

  const pesos1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const pesos2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const dv1 = calc(cnpj.slice(0, 12), pesos1);
  const dv2 = calc(cnpj.slice(0, 13), pesos2);
  return dv1 === parseInt(cnpj[12], 10) && dv2 === parseInt(cnpj[13], 10);
}

export function validarDocumento(valor: string): boolean {
  const tipo = detectarTipo(valor);
  if (tipo === "CPF") return validarCPF(valor);
  if (tipo === "CNPJ") return validarCNPJ(valor);
  return false;
}
