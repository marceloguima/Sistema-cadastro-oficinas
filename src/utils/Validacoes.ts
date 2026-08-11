export function campoObrigatorio(valor: string): string | null {
  return valor.trim() === "" ? "Este campo é obrigatório." : null;
}

export function emailValido(valor: string): string | null {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(valor) ? null : "E-mail inválido.";
}