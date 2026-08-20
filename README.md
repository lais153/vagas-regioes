# Conexão Regional - Sistema SkillMatch 🎯
> Documentação Técnica de Engenharia Front-End (Módulo 01)

Esta aplicação consiste em uma Single Page Application (SPA) modular projetada para realizar o mapeamento inteligente de competências profissionais. O sistema confronta as habilidades técnicas de uma candidata com os requisitos de vagas de emprego locais e remotas.

## 🏗️ Decisões de Arquitetura e Engenharia de Software

### 1. Modelagem com Programação Orientada a Objetos (POO)
* **Classe Construtora `Oportunidade` (`motor.js`):** Atua como a estrutura base de dados da aplicação. Encapsula propriedades nativas das vagas carregadas e expõe a inteligência de cálculo no método `calcularMatch()`.
* **Extensão de Classe `OportunidadeRemota` (`motor.js`):** Aplica os conceitos de herança estrutural e polimorfismo. Invoca o construtor principal por meio do método `super()` e implementa comportamentos customizados de abrangência geográfica.

### 2. Algoritmos de Varredura e Manipulação Dinâmica
* **Modularização ES6:** Divisão estrita do ecossistema de software em microsserviços lógicos (`motor.js`, `dados.js`, `ui.js` e `filtros.js`), mitigando o acoplamento de código.
* **Processamento Avançado de Arrays:** Emprego do método `.map()` para a conversão de objetos literais em instâncias de classe, `.filter()` para a triagem fina do corte regional de estados e `.reduce()` para a centralização estatística do Panorama do Mercado.
* **Privacidade via Closures:** Proteção do escopo global com a função de fábrica `iniciarContadorConsultas()`, encapsulando contadores de estado em uma closure privada.

### 3. Persistência de Estado e Validação
* Integração com a Web Storage API (`localStorage`) aplicando rotinas de sanitização e conversão de strings com `JSON.parse` e `JSON.stringify` para resguardar a sessão ativa da usuária.

### 4. Construção de Interface, Acessibilidade e SEO
* **Acessibilidade Nativa (WCAG):** Preservação do foco por teclado visível de alto contraste (`:focus`), amarração estrutural de formulários (`label for`, `fieldset` e `legend`) e acessibilidade assíncrona para leitores de tela configurada por meio de ganchos dinâmicos `aria-live`.
* **Semântica HTML5 e SEO:** Distribuição da página através de blocos de Landmarks e inclusão de meta tags descritivas para otimização em motores de busca.
* **Responsividade Fluida:** Grade de exibição construída inteiramente sobre propriedades elásticas do CSS Flexbox, respeitando a filosofia Mobile-First.

## 🛠️ Instruções para Execução Local
1. Baixe os arquivos do repositório.
2. Inicialize a aplicação utilizando um servidor local (como a extensão **Live Server** do VS Code) para evitar o bloqueio de políticas de CORS do navegador, visto que o sistema consome recursos assíncronos locais utilizando a API `fetch`.
