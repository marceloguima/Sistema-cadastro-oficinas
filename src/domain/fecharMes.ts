import { FechamentoMensal } from "./FechamentoMensal";
import { Servico } from "./Servico";

export function fecharMes(servicos: Servico[], mes: number, ano: number): FechamentoMensal[] {
  // Passo 1: extrai o mecânico de cada serviço (ainda com repetição)
  const mecanicosRepetidos = servicos.map((servico) => servico.mecanico);

  // Passo 2: remove os repetidos, comparando por id (mantém só a primeira ocorrência de cada um)
  const mecanicosUnicos = mecanicosRepetidos.filter((mecanico, indice) => {
    return mecanicosRepetidos.findIndex((m) => m.id === mecanico.id) === indice;
  });

  // Passo 3: para cada mecânico único, calcula os totais e gera o fechamento dele
  const fechamentos = mecanicosUnicos.map((mecanico) => {
    // separa só os serviços que pertencem a esse mecânico
    const servicosDoMecanico = servicos.filter(
      (servico) => servico.mecanico.id === mecanico.id
    );

    // soma o valor bruto gerado por ele no período
    const totalServicos = servicosDoMecanico.reduce(
      (soma, servico) => soma + servico.preco,
      0
    );

    // calcula quanto disso é comissão dele, usando a % atual do mecânico
    const totalComissao = (totalServicos * mecanico.comissao) / 100;

    // cria o registro congelado desse mecânico nesse mês/ano
    return new FechamentoMensal(mecanico, mes, ano, totalServicos, totalComissao);
  });

  // Passo 4: devolve um FechamentoMensal por mecânico
  return fechamentos;
}