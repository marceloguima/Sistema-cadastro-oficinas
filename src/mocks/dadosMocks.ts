import { Tecnico } from "@/domain/Tecnico";
import { Servico } from "@/domain/Servico";
import { OrdemServico } from "@/domain/OrdemServico";
import { fecharMes } from "@/domain/fecharMes";
import { FechamentoMensal } from "@/domain/FechamentoMensal";

// Técnicos de exemplo
export const jeferson = new Tecnico("Jeferson", "Mecânico", 60);
export const joao = new Tecnico("João", "Eletricista", 40);
export const marcos = new Tecnico("Marcos", "Mecânico", 60);
export const cleber = new Tecnico("Cleber", "Eletricista", 40);
export const gideao = new Tecnico("Gideão", "Mecânico", 60);
export const lucas = new Tecnico("Lucas", "Eletricista", 40);
export const davi = new Tecnico("Davi", "Mecânico", 60);
export const neto = new Tecnico("Neto", "Eletricista", 40);

export const tecnicosMock: Tecnico[] = [jeferson, joao, marcos, cleber, gideao, lucas, davi, neto];

// ---------------------------------------------------------------------------
// Ordens de Serviço Mock
// ---------------------------------------------------------------------------

export const ordensServicoMock: OrdemServico[] = [
  // Agosto 2026
  new OrdemServico(
    "Celta", "Seu João", "NCO-3421", new Date("2026-08-05"),
    [
      new Servico(jeferson, "Troca de correia dentada", 220),
      new Servico(neto, "Troca de correia alternador", 80),
    ]
  ),
  new OrdemServico(
    "Palio branco", "Zé", "ABC-1234", new Date("2026-09-06"),
    [new Servico(joao, "Troca de embreagem", 480)]
  ),
  new OrdemServico(
    "Gol prata", "Neto", "DEF-5678", new Date("2026-08-07"),
    [new Servico(jeferson, "Troca de correia dentada", 220)]
  ),
  new OrdemServico(
    "Uno vermelho", "Dona Rita", "XYZ-9999", new Date("2026-08-09"),
    [
      new Servico(joao, "Troca de correia dentada", 220), 
      new Servico(joao, "Revisão completa", 350),         
      new Servico(joao, "Alinhamento e balanceamento", 120) 
    ]
  ),
  new OrdemServico(
    "Uno vermelho", "Dona Rita", "XYZ-9999", new Date("2026-09-12"),
    [
      new Servico(joao, "Troca de pastilha de freio", 180), 
      new Servico(joao, "Troca de amortecedor", 320)        
    ]
  ),
  new OrdemServico(
    "Strada", "Empresa X", "NBX-0953", new Date("2026-09-14"),
    Array.from({ length: 21 }, () => new Servico(jeferson, "Troca de correia dentada", 220))
  ),
  new OrdemServico(
    "Strada", "Empresa X", "NBX-0953", new Date("2026-08-15"),
    [
      new Servico(davi, "Suspensão dianteira", 380),
      new Servico(jeferson, "Revisão elétrica", 220)
    ]
  ),
  new OrdemServico(
    "Strada", "Empresa X", "NBX-0953", new Date("2026-08-17"),
    [
      new Servico(jeferson, "Troca de óleo", 120),
      new Servico(jeferson, "Instalação de alarme", 300),
      new Servico(marcos, "Troca de correia dentada", 220),
      new Servico(marcos, "Troca de correia dentada", 220)
    ]
  ),
  new OrdemServico(
    "Corolla prata", "Dr. Paulo", "QWE-4521", new Date("2026-08-17"),
    [new Servico(marcos, "Troca de bateria", 150)]
  ),
  new OrdemServico(
    "Hilux", "Fazenda Y", "HLX-2200", new Date("2026-08-17"),
    [new Servico(marcos, "Revisão completa", 650)]
  ),

  // Julho 2026
  new OrdemServico(
    "Hilux", "Fazenda Y", "HLX-2200", new Date("2026-07-05"),
    [new Servico(jeferson, "Troca de correia dentada", 220)]
  ),
  new OrdemServico(
    "Celta preto", "Seu João", "NCO-3421", new Date("2026-07-12"),
    [new Servico(jeferson, "Troca de óleo", 120)]
  ),
  new OrdemServico(
    "Palio branco", "Zé", "ABC-1234", new Date("2026-07-15"),
    [new Servico(joao, "Troca de embreagem", 480)]
  ),
  new OrdemServico(
    "Gol prata", "Neto", "DEF-5678", new Date("2026-09-18"),
    [new Servico(marcos, "Suspensão dianteira", 380)]
  ),
  new OrdemServico(
    "Fiesta cinza", "Maria", "FST-9981", new Date("2026-07-20"),
    [new Servico(cleber, "Revisão elétrica", 220)]
  ),
  new OrdemServico(
    "Onix branco", "Marcelo", "ONX-1111", new Date("2026-07-22"),
    [new Servico(gideao, "Troca de pastilha de freio", 180)]
  ),
  new OrdemServico(
    "Strada", "Empresa X", "NBX-0953", new Date("2026-07-25"),
    [new Servico(gideao, "Alinhamento", 100)]
  ),

  // Junho 2026
  new OrdemServico(
    "Hilux", "Fazenda Y", "HLX-2200", new Date("2026-06-02"),
    [new Servico(jeferson, "Revisão completa", 650)]
  ),
  new OrdemServico(
    "Uno vermelho", "Dona Rita", "XYZ-9999", new Date("2026-06-08"),
    [new Servico(joao, "Troca de bateria", 90)]
  ),
  new OrdemServico(
    "Onix branco", "Marcelo", "ONX-1111", new Date("2026-06-14"),
    [new Servico(marcos, "Troca de correia dentada", 220)]
  ),
  new OrdemServico(
    "Corolla prata", "Dr. Paulo", "QWE-4521", new Date("2026-06-19"),
    [new Servico(cleber, "Instalação de alarme", 300)]
  ),
  new OrdemServico(
    "Celta", "Seu João", "NCO-3421", new Date("2026-06-27"),
    [new Servico(gideao, "Troca de amortecedor", 340)]
  ),
];

// Comentados (pois as importações que utilizam isso irão quebrar por enquanto, como esperado)
// export const servicosMock: Servico[] = [];
// export const servicosJulho: Servico[] = [];
// export const servicosJunho: Servico[] = [];
// export const todosServicosMock: Servico[] = [];

// Fechamentos gerados a partir dos serviços de cada mês anterior.
export const fechamentosMock: FechamentoMensal[] = [
  ...fecharMes(ordensServicoMock.filter(os => os.data.getMonth() === 6).flatMap(os => os.itens), 7, 2026),
  ...fecharMes(ordensServicoMock.filter(os => os.data.getMonth() === 5).flatMap(os => os.itens), 6, 2026),
];
