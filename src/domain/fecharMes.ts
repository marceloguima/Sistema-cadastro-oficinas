import { FechamentoMensal } from "./FechamentoMensal";
import { Servico } from "./Servico";

export function fecharMes(
  servicos: Servico[],
  mes: number,
  ano: number,
): FechamentoMensal[] {
  const tecnicosUnicos = servicos
    .map((servico) => servico.tecnico)
    .filter(
      (tecnico, indice, tecnicos) =>
        tecnicos.findIndex((item) => item.id === tecnico.id) === indice,
    );

  return tecnicosUnicos.map((tecnico) => {
    const servicosDoTecnico = servicos.filter(
      (servico) => servico.tecnico.id === tecnico.id,
    );
    const totalServicos = servicosDoTecnico.reduce(
      (soma, servico) => soma + servico.preco,
      0,
    );
    const totalComissao = (totalServicos * tecnico.comissao) / 100;

    return new FechamentoMensal(
      tecnico,
      mes,
      ano,
      totalServicos,
      totalComissao,
    );
  });
}
