// Manual de avaliação de políticas públicas — renderizador do site.
// Lê o modelo em <template id="tpl"> e o desenha com Preact.
import { h, render, Component, Fragment } from './preact.module.js';

class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(patch) {
    const p = typeof patch === 'function' ? patch(this.state) : patch;
    this.state = Object.assign({}, this.state, p);
    if (this.__update) this.__update();
  }
}

// ---------- lógica do site ----------

const ETAPAS = [
  { nome: 'Agenda', foco: 'Avaliação de necessidade', pergunta: 'O programa responde a uma demanda social que de fato existe?', tecnicas: 'análises documentais comparativas, técnicas de avaliação econômica e análises institucionais.' },
  { nome: 'Formulação e decisão', foco: 'Avaliação de desenho', pergunta: 'A teoria ou o modelo de intervenção é o melhor possível, considerando as relações entre esferas de governo e as diferentes capacidades de gestão no território?', tecnicas: 'revisão dos documentos da formulação, técnicas de planejamento de projetos e comparação com modelos de intervenção semelhantes.' },
  { nome: 'Implementação', foco: 'Avaliação de processo', pergunta: 'Os serviços estão chegando ao público-alvo, com a qualidade prevista? O que emperra a operação?', tecnicas: 'observação estruturada, entrevistas e grupos de discussão com técnicos, gestores e beneficiários.' },
  { nome: 'Avaliação', foco: 'Avaliação de resultados e impactos', pergunta: 'O problema que originou o programa foi enfrentado? Qual a contribuição do programa para isso?', tecnicas: 'entrevistas com agentes, grupos com beneficiários, pesquisas amostrais, desenhos quase-experimentais e estudos comparativos de casos.' },
  { nome: 'Retorno à agenda', foco: 'Avaliação de eficiência', pergunta: 'O custo da operação se justifica pelos efeitos? O programa é replicável em outra escala?', tecnicas: 'análises de custo-benefício e de custo-efetividade, depois de comprovados os resultados.' }
];
const OPCOES = ['Ex ante (diagnóstico)', 'Avaliação de processo', 'Avaliação de impacto', 'Meta-avaliação'];
const QUIZ = [
  { txt: 'Antes de lançar um programa de bolsas, a prefeitura levanta o perfil dos jovens que poderiam ser atendidos e define os indicadores de partida.', certa: 0, exp: 'É uma avaliação ex ante: apoia a formulação e fixa a linha de base para comparações futuras (DRAIBE, 2001).' },
  { txt: 'Dois anos depois, técnicos entrevistam gestores das escolas e observam o atendimento para entender por que os pagamentos das bolsas atrasam.', certa: 1, exp: 'É uma avaliação de processo: busca os fatores que facilitam ou travam a implementação (DRAIBE, 2001).' },
  { txt: 'Uma equipe compara jovens logo acima e logo abaixo do corte de renda do programa para estimar seu efeito sobre a conclusão do ensino médio.', certa: 2, exp: 'É uma avaliação de impacto com desenho quase-experimental (regressão descontínua), que constrói um contrafactual (BATISTA; DOMINGOS, 2017).' },
  { txt: 'Um grupo de pesquisa reúne e analisa criticamente todos os estudos já publicados sobre o programa.', certa: 3, exp: 'É uma meta-avaliação: avalia as avaliações existentes (JANNUZZI, 2016).' }
];
const BLOCOS = [
  { t: '1. Objeto e pergunta', cor: '#E8457D', itens: ['Defini se avalio uma política, um programa ou um projeto', 'Escrevi a pergunta avaliativa e sei para quem é a resposta', 'Identifiquei o estágio do programa e verifiquei se ele é avaliável'] },
  { t: '2. Tipo de avaliação', cor: '#3A95AD', itens: ['Decidi se a avaliação é ex ante ou ex post', 'Escolhi o foco: desenho, processo, resultados, impacto ou eficiência', 'Defini se será interna, externa, mista ou participativa'] },
  { t: '3. Teoria do programa', cor: '#80C9A0', itens: ['Explicitei o modelo lógico (fim, propósito, componentes, atividades)', 'Listei as hipóteses causais que serão testadas', 'Incluí equidade e sustentabilidade entre os resultados esperados'] },
  { t: '4. Critérios e indicadores', cor: '#E8457D', itens: ['Defini o que eficácia, eficiência, efetividade e equidade significam neste caso', 'Conferi validade, confiabilidade e desagregabilidade dos indicadores', 'Escolhi um parâmetro de comparação para cada indicador'] },
  { t: '5. Método', cor: '#3A95AD', itens: ['Associei uma técnica a cada pergunta avaliativa', 'Planejei a amostra, com casos suficientes para cada grupo', 'Se a pergunta é de impacto, defini o contrafactual e as ameaças à validade', 'Defini como os métodos vão se combinar'] },
  { t: '6. Contexto, ética e uso', cor: '#80C9A0', itens: ['Identifiquei quem encomenda, quem executa e os vieses institucionais', 'Garanti consentimento e confidencialidade', 'Planejei como os resultados chegarão a gestores e beneficiários', 'Defini como acompanhar as recomendações'] }
];
const EQUIDADE = [
  'Sei quem a política alcança em relação a quem tem direito a ela',
  'Comparei os resultados entre os grupos que acessam a política',
  'Identifiquei quem fica de fora e qual barreira explica isso',
  'Verifiquei se regras aparentemente neutras produzem efeitos desiguais',
  'Analisei cruzamentos (raça, renda, gênero, território), e não só variáveis isoladas',
  'Os grupos afetados participaram da avaliação e vão receber os resultados'
];
const CLS = {
  mon: { ops: ['Monitoramento', 'Avaliação'], itens: [
    { txt: 'Todo mês, a secretaria confere quantas bolsas foram pagas em relação à meta do período.', certa: 0, exp: 'Acompanha se a execução corresponde ao planejado (MOKATE, 2002).' },
    { txt: 'Uma pesquisa investiga se o programa de fato reduziu a evasão escolar entre os bolsistas.', certa: 1, exp: 'Testa a hipótese do plano: a de que as bolsas reduzem a evasão (MOKATE, 2002).' },
    { txt: 'Um painel alerta o gestor sempre que a entrega de materiais atrasa mais de 15 dias.', certa: 0, exp: 'É a "bandeira vermelha" do monitoramento: detecta obstáculos a tempo de corrigir (MOKATE, 2002).' },
    { txt: 'Especialistas julgam se o desenho do programa era adequado ao problema que o motivou.', certa: 1, exp: 'Julga o mérito e o valor da intervenção, não só o cumprimento do plano (MOKATE, 2002).' }
  ] },
  crit: { ops: ['Eficácia', 'Eficiência', 'Efetividade', 'Equidade'], itens: [
    { txt: 'O programa entregou 95% das cestas de alimentos previstas para o ano.', certa: 0, exp: 'Compara o que foi feito com a meta planejada (DULCI, 2012).' },
    { txt: 'Uma nova logística reduziu o custo por cesta entregue, sem diminuir a quantidade.', certa: 1, exp: 'Relaciona custos e benefícios: mais com menos (DULCI, 2012).' },
    { txt: 'A insegurança alimentar caiu nos municípios atendidos, e o estudo atribui parte da queda ao programa.', certa: 2, exp: 'Mede o efeito sobre a realidade que o programa queria mudar (DULCI, 2012).' },
    { txt: 'A cobertura entre famílias chefiadas por mulheres negras é menor que entre as demais famílias elegíveis.', certa: 3, exp: 'Pergunta como os benefícios se distribuem entre os grupos (MOKATE, 2002).' }
  ] },
  ind: { ops: ['Insumo', 'Processo', 'Resultado', 'Impacto'], itens: [
    { txt: 'Gasto anual por aluno atendido', certa: 0, exp: 'Mede os recursos alocados (JANNUZZI, 2005).' },
    { txt: 'Número de oficinas realizadas no mês', certa: 1, exp: 'Mede o esforço operacional de transformar recursos em produtos (JANNUZZI, 2005).' },
    { txt: 'Percentual do público-alvo inscrito no programa', certa: 2, exp: 'Mede a cobertura, ligada ao cumprimento das metas e à eficácia (JANNUZZI, 2005).' },
    { txt: 'Variação da taxa de mortalidade infantil no território atendido', certa: 3, exp: 'Mede efeitos amplos sobre a realidade social, ligados à efetividade (JANNUZZI, 2005).' }
  ] },
  amo: { ops: ['Probabilística', 'Intencional', 'Por cotas'], itens: [
    { txt: 'Preciso estimar a taxa de evasão de todos os bolsistas do estado, com margem de erro conhecida.', certa: 0, exp: 'Só o sorteio permite generalizar para o universo com precisão conhecida (JANNUZZI, 2016).' },
    { txt: 'Quero entrevistar casos típicos que espelhem a diversidade dos beneficiários para entender suas trajetórias.', certa: 1, exp: 'A seleção de sujeitos típicos compõe um mosaico da diversidade (JANNUZZI, 2016).' },
    { txt: 'Não tenho cadastro para sortear, mas quero que o perfil por sexo e idade se pareça com o da população.', certa: 2, exp: 'As cotas controlam o perfil dos entrevistados para emular a amostra probabilística (JANNUZZI, 2016).' }
  ] },
  bar: { ops: ['Geográfica', 'Econômica', 'Organizacional', 'Simbólica'], itens: [
    { txt: 'A unidade de atendimento mais próxima fica a duas horas de ônibus.', certa: 0, exp: 'A distância e o transporte afastam a população do serviço.' },
    { txt: 'Para começar a receber o benefício, é preciso pagar taxas e deslocamentos do próprio bolso.', certa: 1, exp: 'O custo de acesso pesa mais para quem tem menos renda.' },
    { txt: 'A inscrição só é feita on-line, em horário comercial, e exige documentos difíceis de obter.', certa: 2, exp: 'O modo como o serviço se organiza cria o obstáculo.' },
    { txt: 'Jovens da periferia dizem que a universidade "não é lugar para gente como eles".', certa: 3, exp: 'Percepções, valores e experiências de exclusão afastam as pessoas mesmo quando o serviço existe.' }
  ] }
};
const MOMENTOS = [
  { nome: 'Ex ante', txt: 'antes do início do programa, para apoiar a formulação e fixar a linha de base (DRAIBE, 2001).' },
  { nome: 'Ex post', txt: 'durante a execução ou depois da conclusão, para decidir entre manter ou reformular o programa (COTTA, 1998).' }
];
const FOCOS = [
  { nome: 'Desenho', titulo: 'de desenho', txt: 'julga a pertinência do diagnóstico e da teoria do programa, e aponta falhas no próprio desenho (COTTA, 1998).', tec: 'revisão dos documentos da formulação, análise do modelo lógico e comparação com intervenções semelhantes.', exAnte: true },
  { nome: 'Processo', titulo: 'de processo', txt: 'identifica facilitadores e obstáculos da implementação e verifica se o programa chega à população-alvo (DRAIBE, 2001; COTTA, 1998).', tec: 'observação estruturada, entrevistas e grupos de discussão com técnicos, gestores e beneficiários.', exAnte: false },
  { nome: 'Resultados', titulo: 'de resultados', txt: 'pergunta quanto e com que qualidade os objetivos foram cumpridos (DRAIBE, 2001).', tec: 'indicadores de resultado, registros administrativos e pesquisas amostrais.', exAnte: false },
  { nome: 'Impacto', titulo: 'de impacto', txt: 'isola o efeito líquido do programa sobre a população-alvo, comparando com o que teria acontecido sem ele (DRAIBE, 2001).', tec: 'desenhos experimentais ou quase-experimentais, como pareamento, diferença em diferenças e regressão descontínua.', exAnte: false },
  { nome: 'Eficiência', titulo: 'de eficiência', txt: 'verifica se o custo da operação se justifica pelos efeitos obtidos.', tec: 'análises de custo-benefício e de custo-efetividade.', exAnte: true }
];
const QUEM = [
  { nome: 'Externa', conduz: 'profissionais sem vínculo com a instituição executora', vant: 'maior isenção', risco: 'acesso mais difícil aos dados' },
  { nome: 'Interna', conduz: 'a própria unidade gestora', vant: 'menos conflito e mais acesso à informação', risco: 'perda de objetividade' },
  { nome: 'Mista', conduz: 'equipes internas e externas em conjunto', vant: 'combina conhecimento do programa e distanciamento', risco: 'exige coordenação entre as equipes' },
  { nome: 'Participativa', conduz: 'equipe que inclui beneficiários e outros atores envolvidos', vant: 'incorpora a perspectiva de quem vive a política', risco: 'exige regras que reduzam a assimetria entre participantes' }
];
const CADEIA = [
  { nivel: 'Atividades', txt: 'Selecionar estudantes de baixa renda e pagar as bolsas todo mês' },
  { nivel: 'Componentes', txt: 'Bolsas de permanência e tutoria acadêmica oferecidas' },
  { nivel: 'Propósito', txt: 'Estudantes usam a bolsa e a tutoria e permanecem no curso' },
  { nivel: 'Fim', txt: 'Reduzir a desigualdade de acesso e conclusão do ensino superior' }
];
const CADEIA_ORDEM = [2, 0, 3, 1];
const PROPS = ['Relevância', 'Validade', 'Confiabilidade', 'Cobertura', 'Sensibilidade', 'Especificidade', 'Transparência metodológica', 'Comunicabilidade', 'Periodicidade', 'Factibilidade', 'Desagregabilidade', 'Historicidade'];
const SITUACOES = [
  { q: 'Explorar um tema pouco conhecido, vendo como opiniões se formam em interação', tec: 'Grupo focal', por: 'Grupos de até dez pessoas, com moderador, por no máximo três horas. Os participantes devem ter perfil parecido, para que todos se sintam à vontade para falar (JANNUZZI, 2016).' },
  { q: 'Tratar um tema sensível, como trajetórias de vida ou relações familiares', tec: 'Entrevista individual', por: 'Indicada quando o tema exige confidencialidade ou profundidade, que um grupo não permitiria (JANNUZZI, 2016).' },
  { q: 'Verificar a qualidade do atendimento e dos equipamentos no dia a dia', tec: 'Observação estruturada', por: 'Usa um roteiro de itens para observar o serviço. Para não virar fiscalização, deve investigar as razões do que se observa (JANNUZZI, 2016).' },
  { q: 'Avaliar um programa com povos indígenas, quilombolas ou outro contexto cultural específico', tec: 'Etnografia', por: 'Exige a vivência do avaliador no contexto do programa, registrando o cotidiano de quem vive seus efeitos (JANNUZZI, 2016).' },
  { q: 'Construir um diagnóstico de implementação com técnicos e gestores', tec: 'Oficinas com especialistas, técnicos e gestores', por: 'Reuniões de trabalho, em geral com subgrupos, para identificar problemas de implementação e propor soluções (JANNUZZI, 2016).' },
  { q: 'Saber o que já se sabe sobre a política antes de desenhar a avaliação', tec: 'Compilação bibliográfica, meta-avaliação e análise documental', por: 'Usa estudos e documentos já produzidos para contextualizar a política e orientar avaliações mais específicas (JANNUZZI, 2016).' }
];
const DIMS = [
  { nome: 'Inclusão', q: 'Grupos marginalizados e menos organizados estão representados?' },
  { nome: 'Dinâmicas', q: 'As discussões e as decisões são conduzidas de forma que todos possam influenciar?' },
  { nome: 'Conexões', q: 'O processo dialoga com outros atores sociais, políticos e institucionais?' },
  { nome: 'Conteúdo', q: 'O que se debate e se propõe chega de fato ao desenho da avaliação?' }
];
const NIVEIS = ['Ainda não', 'Em parte', 'Sim'];
const VARS = [
  { nome: 'Raça/cor', opts: [{ rot: '2 grupos', cats: ['negras', 'não negras'] }, { rot: '5 do IBGE', cats: ['brancas', 'pretas', 'pardas', 'amarelas', 'indígenas'] }] },
  { nome: 'Gênero', opts: [{ rot: '2', cats: ['mulheres', 'homens'] }] },
  { nome: 'Renda per capita', opts: [{ rot: '3 faixas', cats: ['renda baixa', 'renda média', 'renda alta'] }, { rot: '5 faixas', cats: ['até ½ SM', '½ a 1 SM', '1 a 2 SM', '2 a 5 SM', 'mais de 5 SM'] }] },
  { nome: 'Território', opts: [{ rot: '2', cats: ['urbano', 'rural'] }] },
  { nome: 'Região', opts: [{ rot: '2 blocos', cats: ['N e NE', 'S e SE'] }, { rot: '5 regiões', cats: ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'] }] },
  { nome: 'Idade', opts: [{ rot: '3 faixas', cats: ['até 24 anos', '25 a 39 anos', '40 anos ou mais'] }] },
  { nome: 'Filhos', opts: [{ rot: '2', cats: ['com filhos', 'sem filhos'] }] }
];
const CZ_CORES = ['#E8457D', '#3A95AD', '#80C9A0', '#EDEFF2'];
const DD0 = { ta: 40, td: 65, ca: 50, cd: 60 };
const LINKS = [
  [['fundamentos', 'cap1', 'como definir o objeto da avaliação'], ['fundamentos', 'para-que', 'para que serve uma avaliação'], ['fundamentos', 'cap2', 'como o estágio do programa muda a avaliação']],
  [['tipos', 'momento', 'a diferença entre ex ante e ex post'], ['tipos', 'aspecto', 'cada foco de avaliação'], ['tipos', 'quem-avalia', 'quem pode conduzir a avaliação']],
  [['indicadores', 'cap5', 'como fazer o modelo lógico'], ['indicadores', 'cap5', 'como identificar as hipóteses causais'], ['criterios', 'cap4', 'os critérios de equidade e sustentabilidade']],
  [['criterios', 'cap4', 'o que significa cada critério'], ['indicadores', 'propriedades', 'as propriedades de um bom indicador'], ['indicadores', 'propriedades', 'por que todo indicador precisa de comparação']],
  [['quali', 'cap8', 'como escolher a técnica'], ['quanti', 'tamanho-amostra', 'como calcular o tamanho da amostra'], ['impacto', 'cap10', 'o contrafactual e as ameaças à validade'], ['impacto', 'cap11', 'como combinar métodos']],
  [['contexto', 'contexto-avaliador', 'o contexto de quem avalia'], ['quali', 'etica', 'os cuidados éticos'], ['contexto', 'uso-resultados', 'como comunicar os resultados'], ['contexto', 'uso-resultados', 'como acompanhar as recomendações']]
];
const ABAS = [
  { id: 'inicio', nome: 'Início' },
  { id: 'fundamentos', nome: 'Fundamentos', cor: '#E8457D', desc: 'O que é avaliar, monitoramento e avaliação, e o papel da avaliação em cada etapa do ciclo de políticas.' },
  { id: 'tipos', nome: 'Tipos de avaliação', cor: '#3A95AD', desc: 'Ex ante e ex post, processo e resultados, quem avalia. Com um quiz para testar.' },
  { id: 'criterios', nome: 'Critérios e resultados', cor: '#80C9A0', desc: 'Eficácia, eficiência, efetividade e equidade; resultados, impactos e efeitos.' },
  { id: 'indicadores', nome: 'Modelo lógico e indicadores', cor: '#E8457D', desc: 'Teoria do programa, propriedades e tipos de indicadores, e monitoramento.' },
  { id: 'quali', nome: 'Técnicas qualitativas', cor: '#3A95AD', desc: 'Entrevistas, grupos focais, observação e análise documental.' },
  { id: 'quanti', nome: 'Técnicas quantitativas', cor: '#80C9A0', desc: 'Surveys, registros administrativos e amostragem, com calculadora de amostra.' },
  { id: 'impacto', nome: 'Impacto e métodos mistos', cor: '#E8457D', desc: 'Contrafactual, grupo de controle, desenhos quase-experimentais e combinação de métodos.' },
  { id: 'contexto', nome: 'Implementação e contexto', cor: '#3A95AD', desc: 'Implementação, contexto institucional, participação e uso dos resultados.' },
  { id: 'equidade', nome: 'Equidade', cor: '#0E1117', desc: 'Interseccionalidade, contexto histórico e matriz de opressão aplicados à avaliação.' },
  { id: 'roteiro', nome: 'Roteiro', cor: '#80C9A0', desc: 'Checklist interativo para desenhar uma avaliação, passo a passo.' },
  { id: 'referencias', nome: 'Referências', cor: '#C9D0D8', desc: 'Bibliografia completa, em ABNT.' }
];
class Component_ extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { bpos: null, arrastando: false, semEsq: true, semDir: false, tab: 'inicio', vis: { inicio: true }, fmAberto: true, de: '', etapa: 0, resp: {}, e: 5, g: 1, ck: {}, cr: {}, bm: 1, bf: 3, bq: 0, cad: 0, cadErr: '', tq: -1, pa: {}, cz: { on: { 0: true, 1: true, 2: true }, op: {}, e: 5, orc: 6000 }, rr: { pe: 40, pb: 28 }, dd: Object.assign({}, DD0) };
  }
  go(id) {
    const vis = Object.assign({}, this.state.vis); vis[id] = true;
    let estreito = false; try { estreito = window.innerWidth < 1100; } catch (err) {}
    this.setState(Object.assign({ tab: id, vis: vis, de: '' }, estreito ? { fmAberto: false } : {}));
    try { window.scrollTo(0, 0); } catch (err) {}
    this.mostrarAba();
  }
  mostrarAba() {
    setTimeout(() => {
      try {
        const bar = document.getElementById('tabbar');
        const ativa = bar && bar.querySelector('[aria-selected="true"]');
        if (ativa) bar.scrollTo({ left: Math.max(0, ativa.offsetLeft - bar.offsetLeft - bar.clientWidth / 2 + ativa.offsetWidth / 2), behavior: 'smooth' });
        setTimeout(() => this.medirBarra(), 350);
      } catch (err) {}
    }, 60);
  }
  medirBarra() {
    try {
      const bar = document.getElementById('tabbar');
      if (!bar) return;
      const semEsq = bar.scrollLeft <= 2;
      const semDir = bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 2;
      if (semEsq !== this.state.semEsq || semDir !== this.state.semDir) this.setState({ semEsq: semEsq, semDir: semDir });
    } catch (err) {}
  }
  rolarBarra(dir) {
    try {
      const bar = document.getElementById('tabbar');
      if (bar) bar.scrollBy({ left: dir * Math.max(200, bar.clientWidth * 0.6), behavior: 'smooth' });
      setTimeout(() => this.medirBarra(), 400);
    } catch (err) {}
  }
  pegarBolinha(ev) {
    if (ev.button !== undefined && ev.button !== 0) return;
    const el = ev.currentTarget;
    const r = el.getBoundingClientRect();
    const sx = ev.clientX, sy = ev.clientY, ox = sx - r.left, oy = sy - r.top;
    let moveu = false;
    const mover = (e) => {
      if (!moveu && Math.hypot(e.clientX - sx, e.clientY - sy) < 5) return;
      moveu = true;
      const x = Math.min(window.innerWidth - 62, Math.max(6, e.clientX - ox));
      const y = Math.min(window.innerHeight - 62, Math.max(6, e.clientY - oy));
      this.setState({ bpos: { x: Math.round(x), y: Math.round(y) }, arrastando: true });
    };
    const soltar = () => {
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('pointerup', soltar);
      window.removeEventListener('pointercancel', soltar);
      if (moveu) {
        this.arrastou = true;
        this.setState({ arrastando: false });
        try { localStorage.setItem('manual-aval-bolinha', JSON.stringify(this.state.bpos)); } catch (err) {}
        setTimeout(() => { this.arrastou = false; }, 0);
      }
    };
    window.addEventListener('pointermove', mover);
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
  }
  teclaBolinha(ev) {
    const passo = ev.shiftKey ? 60 : 20;
    const d = { ArrowLeft: [-passo, 0], ArrowRight: [passo, 0], ArrowUp: [0, -passo], ArrowDown: [0, passo] }[ev.key];
    if (!d) return;
    ev.preventDefault();
    const atual = this.state.bpos || { x: 22, y: 132 };
    const x = Math.min(window.innerWidth - 62, Math.max(6, atual.x + d[0]));
    const y = Math.min(window.innerHeight - 62, Math.max(6, atual.y + d[1]));
    this.setState({ bpos: { x: x, y: y } });
    try { localStorage.setItem('manual-aval-bolinha', JSON.stringify({ x: x, y: y })); } catch (err) {}
  }
  componentDidMount() {
    try { if (window.innerWidth < 1100) this.setState({ fmAberto: false }); } catch (err) {}
    try { const b = JSON.parse(localStorage.getItem('manual-aval-bolinha') || 'null'); if (b && typeof b.x === 'number') this.setState({ bpos: b }); } catch (err) {}
    setTimeout(() => this.medirBarra(), 300);
  }
  irPara(tab, alvo) {
    const vis = Object.assign({}, this.state.vis); vis[tab] = true;
    let estreito = false; try { estreito = window.innerWidth < 1100; } catch (err) {}
    this.setState(Object.assign({ tab: tab, vis: vis, de: 'roteiro' }, estreito ? { fmAberto: false } : {}));
    setTimeout(() => {
      try {
        const el = document.getElementById(alvo);
        if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.animate && el.animate([{ backgroundColor: 'rgba(232,69,125,.18)' }, { backgroundColor: 'rgba(232,69,125,0)' }], { duration: 1600 }); }
        else window.scrollTo(0, 0);
      } catch (err) {}
    }, 80);
  }
  toggle(key) {
    const ck = Object.assign({}, this.state.ck);
    ck[key] = !ck[key];
    this.setState({ ck: ck });
  }
  renderVals() {
    const s = this.state;
    const ti = ABAS.findIndex((a) => a.id === s.tab);
    const v = {};
    ABAS.forEach((a) => { v[a.id] = a.id === s.tab; });
    const escuro = s.tab === 'inicio' || s.tab === 'equidade';
    const abas = ABAS.map((a) => ({
      nome: a.nome, on: a.id === s.tab, vis: !!s.vis[a.id] && a.id !== s.tab && a.id !== 'inicio', go: () => this.go(a.id),
      st: a.id === s.tab ? (escuro ? 'color: #FFFFFF; background: rgba(232,69,125,.24)' : 'color: #0E1117; background: rgba(128,201,160,.3)') + '; font-weight: 600' : (escuro ? 'color: #AEB6BF' : 'color: #5A6672'),
      fst: a.id === s.tab ? 'font-weight: 600; color: ' + (escuro ? '#FFFFFF' : '#0E1117') : 'color: ' + (escuro ? '#AEB6BF' : '#5A6672'),
      dot: a.id === s.tab ? 'background: #E8457D; box-shadow: 0 0 0 4px rgba(232,69,125,.2)' : (s.vis[a.id] && a.id !== 'inicio' ? 'background: #80C9A0; box-shadow: 0 0 0 3px ' + (escuro ? 'rgba(26,31,40,1)' : 'rgba(255,255,255,1)') : 'background: ' + (escuro ? '#1A1F28' : '#FFFFFF') + '; box-shadow: inset 0 0 0 1.5px ' + (escuro ? 'rgba(255,255,255,.35)' : 'rgba(14,17,23,.28)'))
    }));
    const cards = ABAS.slice(1).map((a) => ({ nome: a.nome, desc: a.desc, go: () => this.go(a.id), st: 'border-top-color: ' + a.cor }));
    const prevA = ABAS[ti - 1], nextA = ABAS[ti + 1];
    const pn = {
      show: ti > 0, hasNext: !!nextA,
      prev: prevA ? prevA.nome : '', next: nextA ? nextA.nome : '',
      goPrev: () => { if (prevA) this.go(prevA.id); },
      goNext: () => { if (nextA) this.go(nextA.id); }
    };

    const chipOn = 'background: #0E1117; border-color: #0E1117; color: #FFFFFF';
    const chipOff = 'background: #FFFFFF; border-color: #0E1117; color: #0E1117';
    const chipOnD = 'background: #EDEFF2; border-color: #EDEFF2; color: #0E1117';
    const chipOffD = 'background: transparent; border-color: #5A6672; color: #EDEFF2';
    const signed = (n) => (n > 0 ? '+' : '') + n + ' p.p.';
    // classificadores
    const cls = {};
    Object.keys(CLS).forEach((k) => {
      const c = CLS[k];
      const dark = k === 'bar';
      let ac = 0;
      const itens = c.itens.map((q, qi) => {
        const key = k + '-' + qi;
        const r = s.cr[key];
        const answered = r !== undefined;
        const ok = answered && r === q.certa;
        if (ok) ac++;
        return {
          n: qi + 1, txt: q.txt, exp: q.exp, answered: answered,
          verdict: ok ? 'Isso mesmo.' : 'Não exatamente: a resposta é ' + c.ops[q.certa] + '.',
          fbst: 'margin: 0; font-size: 15px; line-height: 1.6; padding: 12px 14px; ' + (dark ? ('color: #EDEFF2; background: ' + (ok ? '#1F3A30' : '#3A1F2A')) : ('color: #0E1117; background: ' + (ok ? '#E5F3EA' : '#FBE3EC'))),
          ops: c.ops.map((label, oi) => {
            let st = dark ? chipOffD : chipOff;
            if (answered && oi === q.certa) st = 'background: #80C9A0; border-color: #80C9A0; color: #0E1117';
            else if (answered && oi === r) st = 'background: #E8457D; border-color: #E8457D; color: #0E1117';
            return { label: label, on: r === oi, st: st, pick: () => { const cr = Object.assign({}, this.state.cr); cr[key] = oi; this.setState({ cr: cr }); } };
          })
        };
      });
      cls[k] = { itens: itens, acertos: ac, total: c.itens.length, reset: () => { const cr = Object.assign({}, this.state.cr); Object.keys(cr).forEach((x) => { if (x.indexOf(k + '-') === 0) delete cr[x]; }); this.setState({ cr: cr }); } };
    });
    // monte sua avaliação
    const fo = FOCOS[s.bf], mo = MOMENTOS[s.bm], qu = QUEM[s.bq];
    let aviso = '';
    if (s.bm === 0 && !fo.exAnte) aviso = 'este foco observa o programa em funcionamento, então pede uma avaliação ex post. Ex ante, o que se pode fazer é definir os indicadores e a linha de base que permitirão avaliá-lo depois (DRAIBE, 2001).';
    else if (s.bm === 0 && s.bf === 4) aviso = 'ex ante, a análise de custos compara alternativas a partir de efeitos estimados e ajuda a decidir se vale a pena realizar o projeto (COTTA, 1998). Depois de implantado o programa, ela só faz sentido com resultados comprovados (JANNUZZI, 2011a).';
    else if (s.bm === 1 && s.bf === 4) aviso = 'só faz sentido depois que os resultados foram comprovados (JANNUZZI, 2011a).';
    else if (s.bm === 1 && s.bf === 3) aviso = 'sem linha de base nem grupo de comparação, não há como isolar o efeito do programa. Verifique se esses dados existem antes de encomendar a avaliação.';
    const bd = {
      momentos: MOMENTOS.map((m, i) => ({ nome: m.nome, on: s.bm === i, st: s.bm === i ? chipOn : chipOff, pick: () => this.setState({ bm: i }) })),
      focos: FOCOS.map((m, i) => ({ nome: m.nome, on: s.bf === i, st: s.bf === i ? chipOn : chipOff, pick: () => this.setState({ bf: i }) })),
      quem: QUEM.map((m, i) => ({ nome: m.nome, on: s.bq === i, st: s.bq === i ? chipOn : chipOff, pick: () => this.setState({ bq: i }) })),
      titulo: 'Avaliação ' + fo.titulo + ', ' + mo.nome.toLowerCase() + ', ' + qu.nome.toLowerCase(),
      oque: fo.txt.charAt(0).toUpperCase() + fo.txt.slice(1), quando: 'feita ' + mo.txt, tec: fo.tec,
      conduz: qu.conduz.charAt(0).toUpperCase() + qu.conduz.slice(1), vant: qu.vant, risco: qu.risco,
      temAviso: aviso !== '', aviso: aviso
    };
    // cadeia do modelo lógico
    const placed = s.cad;
    const cad = {
      pool: CADEIA_ORDEM.filter((i) => i >= placed).map((i) => ({ txt: CADEIA[i].txt, pick: () => {
        if (i === this.state.cad) this.setState({ cad: this.state.cad + 1, cadErr: '' });
        else this.setState({ cadErr: 'Ainda não. Esse cartão é do nível "' + CADEIA[i].nivel + '". Agora procure o nível "' + CADEIA[this.state.cad].nivel + '".' });
      } })),
      niveis: CADEIA.map((c, i) => ({ nivel: c.nivel, txt: i < placed ? c.txt : '…', st: 'padding: 12px 14px; display: flex; flex-direction: column; gap: 4px; transition: background .3s ease; ' + (i < placed ? 'background: #E8F4F7; border-left: 6px solid #3A95AD' : 'background: #F4F5F7; border-left: 6px dashed #C9D0D8') })).reverse(),
      completo: placed >= CADEIA.length, temErro: s.cadErr !== '', erro: s.cadErr,
      reset: () => this.setState({ cad: 0, cadErr: '' })
    };
    // propriedades dos indicadores
    let pf = 0; const falt = [];
    const prItens = PROPS.map((txt, i) => { const key = 'p' + i; const on = !!s.ck[key]; if (on) pf++; else falt.push(txt.toLowerCase()); return { txt: txt, on: on, st: on ? 'font-weight: 600' : '', toggle: () => this.toggle(key) }; });
    const pr = {
      itens: prItens, feitos: pf, pct: Math.round(100 * pf / 12), temFalta: pf > 0 && pf < 12, faltam: falt.join(', '),
      msg: pf === 0 ? 'marque as que se aplicam' : pf === 12 ? 'raro: confira se não foi otimista' : pf >= 8 ? 'bom equilíbrio' : 'considere complementar com outro indicador',
      reset: () => { const ck = Object.assign({}, this.state.ck); PROPS.forEach((x, i) => { delete ck['p' + i]; }); this.setState({ ck: ck }); }
    };
    // qual técnica
    const tq = {
      ops: SITUACOES.map((x, i) => ({ q: x.q, on: s.tq === i, st: 'text-align: left; font-weight: 400; ' + (s.tq === i ? chipOn : chipOff), pick: () => this.setState({ tq: i }) })),
      tem: s.tq >= 0, vazio: s.tq < 0,
      tec: s.tq >= 0 ? SITUACOES[s.tq].tec : '', por: s.tq >= 0 ? SITUACOES[s.tq].por : ''
    };
    // diferença em diferenças
    const d = s.dd;
    const yv = (v) => Math.max(14, Math.min(266, 240 - 2 * v));
    const did = (d.td - d.ta) - (d.cd - d.ca);
    const cf = d.ta + (d.cd - d.ca);
    const setD = (k) => (ev) => { const nd = Object.assign({}, this.state.dd); nd[k] = Number(ev.target.value); this.setState({ dd: nd }); };
    const dd = {
      ta: d.ta, td: d.td, ca: d.ca, cd: d.cd,
      setTa: setD('ta'), setTd: setD('td'), setCa: setD('ca'), setCd: setD('cd'),
      reset: () => this.setState({ dd: Object.assign({}, DD0) }),
      yTa: yv(d.ta), yTd: yv(d.td), yCa: yv(d.ca), yCd: yv(d.cd), yCf: yv(cf), yMid: Math.round((yv(cf) + yv(d.td)) / 2) + 4,
      adS: signed(d.td - d.ta), cpS: signed(d.td - d.cd), didS: signed(did)
    };
    // participação
    const respondidas = Object.keys(s.pa).length;
    const fracas = DIMS.filter((x, i) => s.pa[i] !== undefined && s.pa[i] < 2).map((x) => x.nome.toLowerCase());
    const pa = {
      itens: DIMS.map((dm, i) => ({ nome: dm.nome, q: dm.q, ops: NIVEIS.map((label, li) => ({ label: label, on: s.pa[i] === li, st: s.pa[i] === li ? (li === 2 ? 'background: #80C9A0; border-color: #80C9A0; color: #0E1117' : li === 1 ? 'background: #3A95AD; border-color: #3A95AD; color: #0E1117' : 'background: #E8457D; border-color: #E8457D; color: #0E1117') : chipOff, pick: () => { const p = Object.assign({}, this.state.pa); p[i] = li; this.setState({ pa: p }); } })) })),
      tem: respondidas > 0,
      msg: respondidas < DIMS.length ? 'Responda as ' + DIMS.length + ' dimensões para ver o resumo. ' + (fracas.length ? 'Até aqui, a reforçar: ' + fracas.join(', ') + '.' : '') : (fracas.length ? 'Dimensões a reforçar: ' + fracas.join(', ') + '. Coelho (2011) mostra que a inclusão formal não basta: as dinâmicas, as conexões e o conteúdo decidem se a participação muda algo.' : 'As quatro dimensões estão contempladas. Registre como, para que a participação fique documentada na avaliação.')
    };
    // calculadora de grupos
    const z = s.cz;
    const fmtN = (v) => v.toLocaleString('pt-BR');
    const setZ = (patch) => this.setState({ cz: Object.assign({}, this.state.cz, patch) });
    const ativos = [];
    const vars = VARS.map((x, i) => {
      const on = !!z.on[i];
      const oi = z.op[i] || 0;
      const cats = x.opts[oi].cats;
      if (on) ativos.push(cats);
      return {
        nome: x.nome, on: on, cats: cats.join(' · '),
        temOpts: on && x.opts.length > 1,
        cardSt: 'display: flex; flex-direction: column; padding: 14px 16px; border: 1px solid ' + (on ? '#5A6672' : '#2A313D') + '; background: ' + (on ? '#1E252D' : '#12161D') + '; transition: all .2s ease',
        sw: 'flex: none; position: relative; width: 34px; height: 20px; border-radius: 10px; background: ' + (on ? '#E8457D' : '#3A434D') + '; transition: background .2s ease',
        knob: 'position: absolute; top: 3px; left: ' + (on ? '17px' : '3px') + '; width: 14px; height: 14px; border-radius: 50%; background: #FFFFFF; transition: left .2s ease',
        pick: () => { const o = Object.assign({}, this.state.cz.on); o[i] = !o[i]; setZ({ on: o }); },
        opts: x.opts.map((p, pi) => ({ rot: p.rot, on: oi === pi, st: oi === pi ? 'background: #EDEFF2; border-color: #EDEFF2; color: #0E1117' : '', pick: () => { const op = Object.assign({}, this.state.cz.op); op[i] = pi; setZ({ op: op }); } }))
      };
    });
    let grupos = 1; ativos.forEach((c) => { grupos *= c.length; });
    const nG = Math.ceil(1 / Math.pow(z.e / 100, 2));
    const totalZ = grupos * nG;
    const porGrupo = Math.floor(z.orc / grupos);
    const margemReal = porGrupo > 0 ? 100 / Math.sqrt(porGrupo) : 999;
    const cabe = z.orc >= totalZ;
    const cobre = Math.min(100, Math.round(100 * z.orc / totalZ));
    const celulas = [];
    const LIM = 24;
    for (let k = 0; k < Math.min(grupos, LIM); k++) {
      let r = k; const partes = [];
      for (let j = ativos.length - 1; j >= 0; j--) { partes.unshift(ativos[j][r % ativos[j].length]); r = Math.floor(r / ativos[j].length); }
      celulas.push({ txt: partes.length ? partes.join(' · ') : 'população total', st: 'border-left-color: ' + CZ_CORES[k % CZ_CORES.length] + '; animation-delay: ' + (k * 15) + 'ms' });
    }
    const vcor = cabe ? '#80C9A0' : (margemReal <= z.e * 1.6 ? '#3A95AD' : '#E8457D');
    const cz = {
      vars: vars, e: z.e, orc: z.orc, orcS: fmtN(z.orc),
      setE: (ev) => setZ({ e: Number(ev.target.value) }),
      setOrc: (ev) => setZ({ orc: Number(ev.target.value) }),
      grupos: fmtN(grupos), nG: fmtN(nG), total: fmtN(totalZ), pessoas: fmtN(grupos * 10),
      conta: ativos.length ? ativos.map((c) => c.length).join(' × ') + ' = ' + fmtN(grupos) : 'nenhum cruzamento',
      vezes: grupos > 1 ? fmtN(grupos) + ' vezes a amostra de um grupo só' : 'sem cruzamentos',
      vtit: cabe ? 'Cabe no orçamento' : 'Não cabe no orçamento',
      vtxt: cabe ? 'Sobram ' + fmtN(z.orc - totalZ) + ' entrevistas, que podem reforçar os grupos menores (sobreamostragem).' : 'Com ' + fmtN(z.orc) + ' entrevistas, cada grupo teria cerca de ' + fmtN(porGrupo) + ' casos, e a margem de erro subiria para ± ' + (porGrupo > 0 ? margemReal.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) : '—') + ' p.p. Reduza os cruzamentos, aceite menos precisão ou amplie a coleta.',
      vcor: vcor,
      vst: 'display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; background: #12161D; border-left: 4px solid ' + vcor,
      barSt: 'height: 100%; width: ' + cobre + '%; background: ' + vcor + '; transition: width .4s ease, background .3s ease',
      cobre: cobre,
      celulas: celulas, temMais: grupos > LIM, mais: fmtN(grupos - LIM),
      alerta: grupos > 30
    };
    // razão de representação
    const razao = s.rr.pb / s.rr.pe;
    const setR = (k) => (ev) => { const r = Object.assign({}, this.state.rr); r[k] = Number(ev.target.value); this.setState({ rr: r }); };
    const rr = {
      pe: s.rr.pe, pb: s.rr.pb, setPe: setR('pe'), setPb: setR('pb'),
      razao: razao.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      leitura: razao < 0.95 ? 'Sub-representado: o grupo recebe menos do que sua parcela entre os elegíveis.' : razao > 1.05 ? 'Sobrerrepresentado: o grupo recebe mais do que sua parcela entre os elegíveis.' : 'Proporcional: o grupo é atendido na proporção em que tem direito.',
      cor: razao < 0.95 ? '#E8457D' : razao > 1.05 ? '#3A95AD' : '#80C9A0'
    };
    const nVis = ABAS.filter((a) => a.id !== 'inicio' && s.vis[a.id]).length;
    const vis = { n: nVis, total: ABAS.length - 1, pct: Math.round(100 * nVis / (ABAS.length - 1)) };
    const etapas = ETAPAS.map((x, i) => ({
      n: i + 1, nome: x.nome, on: s.etapa === i,
      pick: () => this.setState({ etapa: i }),
      st: s.etapa === i ? 'background: #0E1117; color: #F4F5F7' : 'background: #FFFFFF; color: #0E1117',
      barst: 'height: 6px; background: ' + (i <= s.etapa ? '#E8457D' : '#D5DAE0') + '; transition: background .3s ease'
    }));
    const et = Object.assign({ n: s.etapa + 1 }, ETAPAS[s.etapa]);
    let acertos = 0;
    const quiz = QUIZ.map((q, qi) => {
      const r = s.resp[qi];
      const answered = r !== undefined;
      const ok = answered && r === q.certa;
      if (ok) acertos++;
      return {
        n: qi + 1, txt: q.txt, answered: answered, exp: q.exp,
        verdict: ok ? 'Isso mesmo.' : 'Não exatamente: a resposta é ' + OPCOES[q.certa] + '.',
        fbst: 'margin: 0; font-size: 15px; line-height: 1.6; padding: 12px 14px; color: #EDEFF2; background: ' + (ok ? '#1F3A30' : '#3A1F2A'),
        ops: OPCOES.map((label, oi) => {
          let st = 'border-color: #5A6672; color: #EDEFF2';
          if (answered && oi === q.certa) st = 'background: #80C9A0; border-color: #80C9A0; color: #0E1117';
          else if (answered && oi === r) st = 'background: #E8457D; border-color: #E8457D; color: #0E1117';
          return { label: label, on: r === oi, st: st, pick: () => { const resp = Object.assign({}, this.state.resp); resp[qi] = oi; this.setState({ resp: resp }); } };
        })
      };
    });
    const nGrupo = Math.ceil(1 / Math.pow(s.e / 100, 2));
    const fmt = (v) => v.toLocaleString('pt-BR');
    let rFeitos = 0, rTotal = 0;
    const itemSt = (on) => on ? 'text-decoration: line-through; opacity: .6; transition: opacity .2s ease' : 'transition: opacity .2s ease';
    const blocos = BLOCOS.map((b, bi) => {
      let done = 0;
      const itens = b.itens.map((txt, ii) => {
        const key = 'r' + bi + '-' + ii;
        const on = !!s.ck[key];
        if (on) done++;
        const lk = LINKS[bi][ii];
        return { txt: txt, on: on, st: itemSt(on), toggle: () => this.toggle(key), link: lk[2], ir: () => this.irPara(lk[0], lk[1]) };
      });
      rFeitos += done; rTotal += itens.length;
      return { t: b.t, n: itens.length, done: done, itens: itens, st: 'border-top-color: ' + b.cor, barst: 'height: 100%; width: ' + Math.round(100 * done / itens.length) + '%; background: ' + b.cor + '; transition: width .45s ease' };
    });
    let eqFeitos = 0;
    const equidade = EQUIDADE.map((txt, i) => {
      const key = 'e' + i;
      const on = !!s.ck[key];
      if (on) eqFeitos++;
      return { txt: txt, on: on, st: itemSt(on), toggle: () => this.toggle(key) };
    });
    const rPct = Math.round(100 * rFeitos / rTotal);
    const faixa = rPct < 34 ? 0 : rPct < 67 ? 1 : rPct < 100 ? 2 : 3;
    const gz = {
      ang: -90 + 1.8 * rPct,
      dash: rPct + ' 100',
      cor: ['#E8457D', '#3A95AD', '#80C9A0', '#80C9A0'][faixa],
      corTxt: ['#C62E66', '#246C80', '#276B4D', '#276B4D'][faixa],
      status: ['Ponto de partida', 'Avaliação tomando forma', 'Quase pronta', 'Pronta para ir a campo'][faixa],
      dica: rPct === 0 ? 'comece pelo objeto e pela pergunta.' : faixa < 3 ? 'use os links abaixo de cada item para rever o conteúdo.' : 'bom trabalho.'
    };
    const hd = {
      cls: escuro ? 'hd-dk' : 'hd-lt', brand: escuro ? '#EDEFF2' : '#0E1117',
      st: 'position: sticky; top: 0; z-index: 10; transition: background .3s ease, border-color .3s ease; ' + (escuro ? 'background: #0E1117; border-bottom: 1px solid #2A313D' : 'background: rgba(255,255,255,.92); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid #DEE2E7')
    };
    const nLidas = ABAS.filter((a) => a.id !== 'inicio' && s.vis[a.id]).length;
    const fm = { cls: 'fm ' + (escuro ? 'dk' : 'lt'), bcls: 'bubble ' + (escuro ? 'dk' : 'lt'), muted: escuro ? '#9AA3AE' : '#5A6672', icone: escuro ? '#EDEFF2' : '#0E1117',
      nVis: nLidas, total: ABAS.length - 1, dash: rPct + ' 100', dashVis: Math.round(100 * nLidas / (ABAS.length - 1)) + ' 100', roteiro: () => this.go('roteiro'),
      mainCls: s.fmAberto && !s.bpos ? 'comfm' : '', aberto: s.fmAberto, fechado: !s.fmAberto, fechar: () => this.setState({ fmAberto: false }),
      abrir: () => { if (!this.arrastou) this.setState({ fmAberto: true }); },
      pegar: (ev) => this.pegarBolinha(ev), tecla: (ev) => this.teclaBolinha(ev),
      bst: s.bpos ? 'left: ' + s.bpos.x + 'px; top: ' + s.bpos.y + 'px' : '',
      pst: ''
    };
    if (s.bpos) {
      let vw = 1280, vh = 800;
      try { vw = window.innerWidth; vh = window.innerHeight; } catch (err) {}
      const px = Math.min(vw - 252, Math.max(8, s.bpos.x));
      const py = Math.min(Math.max(8, vh - 420), Math.max(8, s.bpos.y));
      fm.pst = 'left: ' + px + 'px; top: ' + py + 'px; max-height: calc(100vh - ' + (py + 16) + 'px)';
    }
    if (s.arrastando) fm.bcls += ' drag';
    const volta = { tem: s.de === 'roteiro' && s.tab !== 'roteiro', ir: () => this.go('roteiro') };
    return {
      gz: gz, fm: fm, volta: volta, hd: hd,
      tb: { semEsq: s.semEsq, semDir: s.semDir, esq: () => this.rolarBarra(-1), dir: () => this.rolarBarra(1), medir: () => this.medirBarra() },
      v: v, abas: abas, cards: cards, pn: pn, vis: vis, cls: cls, bd: bd, cad: cad, pr: pr, tq: tq, dd: dd, pa: pa, cz: cz, rr: rr, goInicio: () => this.go('inicio'),
      etapas: etapas, et: et,
      quiz: quiz, acertos: acertos, totalQuiz: QUIZ.length,
      resetQuiz: () => this.setState({ resp: {} }),
      e: s.e, g: s.g,
      setE: (ev) => this.setState({ e: Number(ev.target.value) }),
      setG: (ev) => this.setState({ g: Number(ev.target.value) }),
      nGrupo: fmt(nGrupo), nTotal: fmt(nGrupo * s.g),
      blocos: blocos, rFeitos: rFeitos, rTotal: rTotal, rPct: rPct, rCompleto: rFeitos === rTotal,
      limparRoteiro: () => { const ck = {}; Object.keys(this.state.ck).forEach((k) => { if (k.charAt(0) === 'e') ck[k] = this.state.ck[k]; }); this.setState({ ck: ck }); },
      equidade: equidade, eqFeitos: eqFeitos, eqTotal: EQUIDADE.length, eqPct: Math.round(100 * eqFeitos / EQUIDADE.length)
    };
  }
}

// ---------- renderizador ----------
const HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
const ONE = /^\{\{\s*([^}]*?)\s*\}\}$/;

function resolve(expr, ctx) {
  if (expr === 'true') return true;
  if (expr === 'false') return false;
  if (expr === 'null') return null;
  if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
  let v = ctx;
  for (const k of expr.split('.')) { if (v == null) return undefined; v = v[k]; }
  return v;
}
function interp(str, ctx) {
  return str.replace(HOLE, (_, e) => { const v = resolve(e, ctx); return v == null ? '' : String(v); });
}

function renderNodes(nodes, ctx) {
  const out = [];
  for (const n of nodes) { const r = renderNode(n, ctx); if (r !== null && r !== undefined) out.push(r); }
  return out;
}

function renderNode(node, ctx) {
  if (node.nodeType === 3) {
    const t = node.nodeValue;
    if (/^\s*$/.test(t) && t.indexOf('\n') >= 0) return null;
    return t.indexOf('{{') >= 0 ? interp(t, ctx) : t;
  }
  if (node.nodeType !== 1) return null;
  const tag = node.localName;
  if (tag === 'sc-for') {
    const list = resolve(node.getAttribute('list').replace(ONE, '$1'), ctx) || [];
    const as = node.getAttribute('as');
    return list.map((item, i) => h(Fragment, { key: i }, ...renderNodes(node.childNodes, Object.assign({}, ctx, { [as]: item }))));
  }
  if (tag === 'sc-if') {
    const expr = node.getAttribute('value').replace(ONE, '$1');
    return resolve(expr, ctx) ? h(Fragment, { key: 'if:' + expr }, ...renderNodes(node.childNodes, ctx)) : null;
  }
  const props = {};
  const isRange = tag === 'input' && node.getAttribute('type') === 'range';
  for (const a of node.attributes) {
    let name = a.name;
    if (name.indexOf('hint-placeholder') === 0) continue;
    const m = a.value.match(ONE);
    const val = m ? resolve(m[1], ctx) : (a.value.indexOf('{{') >= 0 ? interp(a.value, ctx) : a.value);
    if (name === 'onchange' && isRange) name = 'oninput';
    if (name.indexOf('aria-') === 0 && typeof val === 'boolean') { props[name] = String(val); continue; }
    if ((name === 'disabled' || name === 'checked') && val === '') { props[name] = true; continue; }
    props[name] = val;
  }
  const kids = node.localName === 'template' ? [] : renderNodes(node.childNodes, ctx);
  return h(tag, props, ...kids);
}

const tpl = document.getElementById('tpl').content;
const roots = Array.from(tpl.childNodes);

class App extends Component {
  constructor(props) {
    super(props);
    this.logic = new Component_();
    this.logic.__update = () => this.forceUpdate();
  }
  componentDidMount() { if (typeof this.logic.componentDidMount === 'function') this.logic.componentDidMount(); }
  render() {
    const vals = this.logic.renderVals();
    return h(Fragment, null, ...renderNodes(roots, vals));
  }
}

render(h(App, null), document.getElementById('app'));
