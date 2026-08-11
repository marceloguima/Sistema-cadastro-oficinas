import { Mecanico } from "@/domain/Mecanico";
import { Servico } from "@/domain/Servico";

// Mecânicos de exemplo
export const jeferson = new Mecanico("Jeferson", 60);
export const joao = new Mecanico("João", 40);

export const mecanicosMock: Mecanico[] = [jeferson, joao];

// Serviços de exemplo, usando os mecânicos acima
export const servicosMock: Servico[] = [
  new Servico(jeferson, "Troca de correia dentada", 220, new Date("2026-07-20")),
  new Servico(jeferson, "Troca de correia alternador", 80, new Date("2026-07-20")),
  new Servico(joao, "Troca de embreagem", 480, new Date("2026-07-20")),
  new Servico(jeferson, "Troca de correia dentada", 220, new Date("2026-07-20")),
  new Servico(joao, "Troca de correia dentada", 220, new Date("2026-07-20")),
  new Servico(jeferson, "Troca de correia dentada", 220, new Date("2026-07-20")),
  new Servico(joao, "Troca de rolamento", 80, new Date("2026-07-21"))
];