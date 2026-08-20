export function exibirMensagensStatus(alvo, tipo, detalhe = "") {
  alvo.innerHTML = "";
  if (!tipo) return;

  const informacao = document.createElement("div");
  informacao.style.padding = "1rem";
  informacao.style.fontWeight = "bold";

  if (tipo === "carregando") {
    informacao.textContent = "⏳ Sincronizando novas vagas da nuvem...";
    informacao.style.color = "#6d28d9";
  } else if (tipo === "erro") {
    informacao.textContent = `⚠️ Alerta do Sistema: ${detalhe}.`;
    informacao.style.color = "#9f1239";
  } else if (tipo === "vazio") {
    informacao.textContent = "🔍 Nenhuma oportunidade atende aos filtros regionais selecionados.";
    informacao.style.color = "#9a3412";
  }
  alvo.appendChild(informacao);
}

export function construirBlocoMétricas(alvo, dadosProcessados) {
  alvo.innerHTML = "";
  if (dadosProcessados.length === 0) return;

  const resumo = dadosProcessados.reduce((acc, card) => {
    acc.totalizador += card.taxa;
    if (card.nível === "Alta") acc.qtdAlta++;
    if (card.nível === "Média") acc.qtdMedia++;
    if (card.nível === "Baixa") acc.qtdBaixa++;

    card.instancia.competenciasExigidas.forEach(skill => {
      acc.mapaSkills[skill] = (acc.mapaSkills[skill] || 0) + 1;
    });

    return acc;
  }, { totalizador: 0, qtdAlta: 0, qtdMedia: 0, qtdBaixa: 0, mapaSkills: {} });

  const mediaGeral = Math.round(resumo.totalizador / dadosProcessados.length);
  const habilidadesDestaque = Object.entries(resumo.mapaSkills)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 3)
    .map(el => el[0]);

  alvo.innerHTML = `
    <h3>📊 Monitor de Contratações Regional</h3>
    <p>• Média de aderência local: <strong>${mediaGeral}%</strong></p>
    <p>• Indicadores de Afinidade: <span style="color: green">Alta (${resumo.qtdAlta})</span> | <span style="color: orange">Média (${resumo.qtdMedia})</span> | <span style="color: red">Baixa (${resumo.qtdBaixa})</span></p>
    <p>• Requisitos Críticos Solicitados: <strong>${habilidadesDestaque.join(", ") || "Nenhum"}</strong></p>
  `;
}

export function desenharVagaPrincipal(alvo, objetoDestaque) {
  alvo.innerHTML = "";
  if (!objetoDestaque) return;

  const { campea, trilhaEstudos } = objetoDestaque;
  const container = document.createElement("div");
  container.className = "box-sugestao";
  container.innerHTML = `
    <h3>💡 Recomendação por Maior Afinidade</h3>
    <h4>${campea.instancia.obterDescricaoFormatada()}</h4>
    <p>Match Calculado: <strong>${campea.taxa}%</strong></p>
    <p style="margin-top: 0.5rem; color: #4c1d95;">📈 <strong>Plano de Estudos:</strong> ${trilhaEstudos}</p>
  `;
  alvo.appendChild(container);
}

export function construirCardsMercado(alvo, dadosProcessados) {
  alvo.innerHTML = "";

  dadosProcessados.forEach(item => {
    const cardElemento = document.createElement("div");
    cardElemento.classList.add("item-vaga");
    
    if (item.nível === "Alta") cardElemento.classList.add("borda-alta");
    if (item.nível === "Média") cardElemento.classList.add("borda-media");
    if (item.nível === "Baixa") cardElemento.classList.add("borda-baixa");

    cardElemento.innerHTML = `
      <div>
        <h3>${item.instancia.obterDescricaoFormatada()}</h3>
        <p style="margin-top: 0.5rem;">Orçamento: R$ ${item.instancia.remuneracao.toLocaleString("pt-BR")}</p>
        <p>Modelo: <strong>${item.instancia.regime}</strong></p>
      </div>
      <div style="margin-top: 1.2rem;">
        <p>Aderência: <strong>${item.taxa}%</strong> (${item.nível})</p>
        <p style="font-size: 0.9rem; color: #4c1d95;">Competências Exigidas: ${item.instancia.competenciasExigidas.join(", ")}</p>
        <p style="font-size: 0.85rem; color: green;">Suas Habilidades: ${item.batem.join(", ") || "Nenhuma"}</p>
        <p style="font-size: 0.85rem; color: #9f1239;">Habilidades Faltantes: ${item.faltam.join(", ") || "Nenhuma"}</p>
      </div>
    `;
    alvo.appendChild(cardElemento);
  });
}
