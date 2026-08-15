import { Tecnico } from "@/domain/Tecnico";
import { Servico } from "@/domain/Servico";

// Técnicos de exemplo
export const jeferson = new Tecnico("Jeferson", "Mecânico", 60);
export const joao = new Tecnico("João", "Eletricista", 40);
export const Marcos = new Tecnico("Marcos", "Mecânico", 60);
export const Cleber = new Tecnico("Cleber", "Eletricista", 40);
export const Gideao = new Tecnico("Gideão", "Mecânico", 60);
export const Lucas = new Tecnico("Lucas", "Eletricista", 40);
export const Davi = new Tecnico("Davi", "Mecânico", 60);
export const Neto = new Tecnico("Neto", "Eletricista", 40);

export const tecnicosMock: Tecnico[] = [jeferson, joao, Marcos, Cleber, Gideao, Lucas, Davi, Neto];

// Serviços de exemplo, usando os técnicos acima
export const servicosMock: Servico[] = [
  new Servico(jeferson, "Troca de correia dentada", "Celta", 220, new Date("2026-07-20"), "NCO-3421"),
  new Servico(jeferson, "Troca de correia alternador", "Celta preto seu João", 80, new Date("2026-07-20")),
  new Servico(joao, "Troca de embreagem", "Palio branco Zé", 480, new Date("2026-07-20")),
  new Servico(jeferson, "Troca de correia dentada", "Gol prata Neto", 220, new Date("2026-07-20")),
  new Servico(joao, "Troca de correia dentada", "Uno vermelho Dona Rita", 220, new Date("2026-07-20")),
  new Servico(jeferson, "Troca de correia dentada", "Strada", 220, new Date("2026-07-20"), "NBX-0953"),
];
