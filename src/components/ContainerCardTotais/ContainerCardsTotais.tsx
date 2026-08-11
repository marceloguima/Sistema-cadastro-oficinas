import React from 'react'
import styles from "./ContainerCardsTotais.module.css"

import {
    WalletCards,
    Building2,
    Wrench,
} from "lucide-react";

import { CardTotais } from '../CardTotais/CardTotais'

import { servicosMock } from '@/mocks/dadosMocks';

export function ContainerCardsTotais () {
  return (
      <div className={styles.containerCardsTotais}>
                <CardTotais
                classVariante={styles.caixaTotal}
                    icone={WalletCards}
                    descricao="Caixa total"
                    valor={100}
                />
                <CardTotais
                classVariante={styles.caixaEmpresa}
                    icone={Building2}
                    descricao="Caixa da empresa"
                    valor={50}
                />
                <CardTotais
                classVariante={styles.caixaMecanico}
                    icone={Wrench}
                    descricao="Caixa Dos mecanicos"
                    valor={50}
                />
            </div>
  )
}

