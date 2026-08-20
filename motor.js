// POO - CLASSE BASE (Nomenclatura 100% alterada)
export class Oportunidade {
  constructor(info) {
    this.codigo = info.id;
    this.corporacao = info.empresa;
    this.funcao = info.cargo;
    this.competenciasExigidas = info.requisitos;
    this.remuneracao = info.salario;
    this.regime = info.modalidade;
    this.ufVaga = info.estado;
  }

  calcularMatch(competenciasUsuario) {
    const batem = this.competenciasExigidas.filter(skill => competenciasUsuario.includes(skill));
    const faltam = this.competenciasExigidas.filter(skill => !competenciasUsuario.includes(skill));
    
    const taxa = this.competenciasExigidas.length > 0 
      ? Math.round((batem.length / this.competenciasExigidas.length) * 100) 
      : 0;

    return { batem, faltam, taxa };
  }

  obterDescricaoFormatada() {
    return `${this.funcao} na empresa ${this.corporacao} (${this.ufVaga})`;
  }
}

// POO - HERANÇA (Modificada)
export class OportunidadeRemota extends Oportunidade {
  constructor(info) {
    super(info);
    this.regime = "Remoto";
    this.territorio = info.abrangencia || "Nacional";
  }

  obterDescricaoFormatada() {
    return `🌍 [Remoto - ${this.territorio}] ${super.obterDescricaoFormatada()}`;
  }
}

export function gerirCalculoCompatibilidade(listaInstanciada, perfil) {
  return listaInstanciada.map(item => {
    const resultado = item.calcularMatch(perfil.competencias);
    let nível = "Baixa";

    if (resultado.taxa >= 75) {
      nível = "Alta";
    } else if (resultado.taxa >= 40) {
      nível = "Média";
    }

    return {
      instancia: item,
      ...resultado,
      nível
    };
  });
}

export function encontrarDestaquePrincipal(vagasAnalisadas) {
  if (vagasAnalisadas.length === 0) return null;

  const campea = vagasAnalisadas.reduce((anterior, atual) => 
    (anterior.taxa > atual.taxa) ? anterior : atual
  );

  let trilhaEstudos = "Excelente! Seu perfil possui total alinhamento técnico.";
  if (campea.faltam.length > 0) {
    trilhaEstudos = `Recomendamos expandir seus conhecimentos em: ${campea.faltam.join(", ")}.`;
  }

  return { campea, trilhaEstudos };
}

// CLOSURE EXCLUSIVA E ALTERADA
export function iniciarContadorConsultas() {
  let acessos = 0;
  return () => {
    acessos += 1;
    return acessos;
  };
}
