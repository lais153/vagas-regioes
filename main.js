import { requisitarDadosVagas, persistirDadosSessao, buscarDadosSessao } from "./dados.js";
import { Oportunidade, OportunidadeRemota, gerirCalculoCompatibilidade, encontrarDestaquePrincipal, iniciarContadorConsultas } from "./motor.js";
import { executarFiltroRegional } from "./filtros.js";
import { exibirMensagensStatus, construirBlocoMétricas, desenharVagaPrincipal, construirCardsMercado } from "./ui.js";

const form = document.getElementById("form-cadastro");
const erroBox = document.getElementById("caixa-erro");
const statusDiv = document.getElementById("aviso-rede");
const metricasDiv = document.getElementById("bloco-indicadores");
const destaqueDiv = document.getElementById("vaga-recomenda");
const painelDiv = document.getElementById("painel-oportunidades");

let memoriaVagasBrutas = [];
const incrementarBusca = iniciarContadorConsultas();

async function startApp() {
  exibirMensagensStatus(statusDiv, "carregando");
  try {
    memoriaVagasBrutas = await requisitarDadosVagas();
    exibirMensagensStatus(statusDiv, null);
    
    const dadosCarregados = buscarDadosSessao();
    if (dadosCarregados.perfil) {
      restaurarDadosInterface(dadosCarregados.perfil, dadosCarregados.opcRemoto);
      dispararMotorAnalise(dadosCarregados.perfil, dadosCarregados.opcRemoto);
    }
  } catch (falha) {
    exibirMensagensStatus(statusDiv, "erro", falha.message);
  }
}

function restaurarDadosInterface(perfil, opcRemoto) {
  form["nome-usuario"].value = perfil.nomeCompleto;
  form["seletor-uf"].value = perfil.local;
  document.getElementById("filtro-remoto").checked = opcRemoto;
  
  const boxes = form.querySelectorAll("input[name='skills']");
  boxes.forEach(box => {
    if (perfil.competencias.includes(box.value)) {
      box.checked = true;
    }
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  erroBox.textContent = "";

  const marcados = form.querySelectorAll("input[name='skills']:checked");
  const listaSkills = Array.from(marcados).map(el => el.value);
  
  const txtNome = form["nome-usuario"].value.trim();
  const txtUf = form["seletor-uf"].value;
  const incluirRemoto = document.getElementById("filtro-remoto").checked;

  if (!txtNome) {
    erroBox.textContent = "Insira o nome da profissional.";
    return;
  }
  if (!txtUf) {
    erroBox.textContent = "Selecione o estado de atuação.";
    return;
  }
  if (listaSkills.length < 2) {
    erroBox.textContent = "Marque pelo menos 2 competências técnicas.";
    return;
  }

  const objetoPerfil = {
    nomeCompleto: txtNome,
    local: txtUf,
    competencias: listaSkills
  };

  persistirDadosSessao(objetoPerfil, incluirRemoto);
  dispararMotorAnalise(objetoPerfil, incluirRemoto);
  
  console.log(`Log Operacional - Consulta de Mercado de nº: ${incrementarBusca()}`);
});

function dispararMotorAnalise(perfil, aceitaRemoto) {
  const instânciasMapeadas = memoriaVagasBrutas.map(item => {
    if (item.modalidade === "Remoto") {
      return new OportunidadeRemota(item);
    }
    return new Oportunidade(item);
  });

  const elegiveis = executarFiltroRegional(instânciasMapeadas, perfil, aceitaRemoto);

  if (elegiveis.length === 0) {
    exibirMensagensStatus(statusDiv, "vazio");
    metricasDiv.innerHTML = "";
    destaqueDiv.innerHTML = "";
    painelDiv.innerHTML = "";
    return;
  }

  exibirMensagensStatus(statusDiv, null);

  const dadosFinais = gerirCalculoCompatibilidade(elegiveis, perfil);

  construirBlocoMétricas(metricasDiv, dadosFinais);
  
  const principal = encontrarDestaquePrincipal(dadosFinais);
  desenharVagaPrincipal(destaqueDiv, principal);
  
  construirCardsMercado(painelDiv, dadosFinais);
}

startApp();
