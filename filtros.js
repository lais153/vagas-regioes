export function verificarElegibilidade(vaga, perfil, aceitaRemotoFora) {
  if (vaga.ufVaga === perfil.local) return true;

  if (vaga.regime === "Remoto") {
    return aceitaRemotoFora;
  }

  return false;
}

export function executarFiltroRegional(lista, perfil, aceitaRemoto) {
  return lista.filter(vaga => verificarElegibilidade(vaga, perfil, aceitaRemoto));
}
