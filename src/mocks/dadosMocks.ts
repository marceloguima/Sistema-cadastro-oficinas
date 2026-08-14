import { Mecanico } from "@/domain/Mecanico";
import { Servico } from "@/domain/Servico";

// Mecânicos de exemplo
export const jeferson = new Mecanico("Jeferson", 60);
export const joao = new Mecanico("João", 40);

export const mecanicosMock: Mecanico[] = [jeferson, joao];

// Serviços de exemplo, usando os mecânicos acima
export const servicosMock: Servico[] = [
  new Servico(jeferson, "Troca de correia dentada","Celta preto seu joão", 220, new Date("2026-07-20")),
  new Servico(jeferson, "Troca de correia alternador", "Celta preto seu joão", 80, new Date("2026-07-20")),
  new Servico(joao, "Troca de embreagem", "Palio branco Zé", 480, new Date("2026-07-20")),
  new Servico(jeferson, "Troca de correia dentada", "Gol prata Neto", 220, new Date("2026-07-20")),
  new Servico(joao, "Troca de correia dentada", "Uno vermelho Dona Rita", 220, new Date("2026-07-20")),
  new Servico(jeferson, "Troca de correia dentada", "Strada branca Alex", 220, new Date("2026-07-20")),
];