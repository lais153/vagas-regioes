const BANCO_URL = "./assets/dados/oportunidades.json";

export async function requisitarDadosVagas() {
  try {
    const conexao = await fetch(BANCO_URL);
    if (!conexao.ok) {
      throw new Error(`Falha de comunicação: Status HTTP ${conexao.status}`);
    }
    return await conexao.json();
  } catch (falha) {
    console.error("Erro ao ler JSON de oportunidades:", falha);
    throw falha;
  }
}

// Chaves do localStorage modificadas para não misturar com o seu projeto
export function persistirDadosSessao(perfil, opcRemoto) {
  localStorage.setItem("app_esposa_perfil", JSON.stringify(perfil));
  localStorage.setItem("app_esposa_remoto", JSON.stringify(opcRemoto));
}

export function buscarDadosSessao() {
  const cachePerfil = localStorage.getItem("app_esposa_perfil");
  const cacheRemoto = localStorage.getItem("app_esposa_remoto");

  return {
    perfil: cachePerfil ? JSON.parse(cachePerfil) : null,
    opcRemoto: cacheRemoto ? JSON.parse(cacheRemoto) : true
  };
}
