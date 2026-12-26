// Guião de teste para outras pessoas (#teste). As respostas ficam só no navegador de quem testa,
// que as copia e envia por mensagem. O separador só aparece a quem abriu a ligação do teste.
{
const KEY='estudo-marketing-teste',$=s=>document.querySelector(s);
let R={};
try{R=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(R))}catch{}};
const TAREFAS=[
['ver','Olha para a página "Hoje" durante meio minuto, sem carregar em nada. Depois responde à pergunta 1, aqui em baixo.'],
['licao','Volta a "Hoje", abre um conceito que te interesse, lê a lição e responde às quatro perguntas do fim.'],
['fundo','Na mesma lição, abre "Vai mais fundo" e escreve uma nota tua.'],
['busca','Em "Matérias", procura um tema de que já tenhas ouvido falar, por exemplo "preço" ou "marca".'],
['rever','Abre "Rever" e tenta perceber para que serve.']
];
// [chave, pergunta, opções] ou [chave, pergunta] para resposta escrita
const PERGUNTAS=[
['serve','1. Por palavras tuas, para que serve esta app?'],
['nivel','2. Quanto sabes de marketing?',['Quase nada','Alguma coisa','Estudo ou trabalho nisso']],
['aprendi','3. Que lição fizeste? Explica o que aprendeste numa ou duas frases, sem voltar a ler.'],
['tamanho','4. A lição pareceu-te:',['Curta','No ponto','Longa']],
['quiz','5. As perguntas do fim foram:',['Fáceis','No ponto','Difíceis']],
['parou','6. Em que momento ficaste sem perceber algo, ou sem saber onde carregar?'],
['erro','7. Viste algum erro? No texto, numa resposta ou no ecrã.'],
['ultima','8. Quando foi a última vez que quiseste aprender algo assim? O que usaste?'],
['muda','9. Se só pudesses mudar uma coisa, qual era?'],
['volta','10. Voltavas a abrir a app esta semana?',['Sim','Talvez','Não']]
];
const progresso=()=>{let p={};try{p=JSON.parse(localStorage.getItem('estudo-marketing-v1'))||{}}catch{}
  return Object.entries(p).filter(([,x])=>x&&x.done).map(([id,x])=>{const l=window.LICOES.find(l=>l.id===id);return l?l.t+' ('+x.score+'/'+l.q.length+')':''}).filter(Boolean)};
const texto=()=>{const f=progresso(),n=TAREFAS.filter(([k])=>R['t_'+k]).length;
  return ['TESTE: ESTUDO DE MARKETING',...PERGUNTAS.map(([k,p])=>p+'\n'+((R[k]||'').trim()||'(sem resposta)')),
  'Tarefas feitas: '+n+' de '+TAREFAS.length,'Lições feitas: '+(f.length?f.slice(0,8).join('; ')+(f.length>8?' e mais '+(f.length-8):''):'nenhuma'),'Largura do ecrã: '+innerWidth+' px'].join('\n\n')};
const mostra=()=>{const e=$('#t-texto');if(e)e.value=texto()};
const menu=()=>{$('#nt').hidden=!R.ativo};
window.TESTE={
  abrir(){if(!R.ativo){R.ativo=true;guarda()}menu()},
  html:()=>`<div class="in"><section class="sec teste"><h1>Ajuda a testar esta app</h1>
  <p class="intro">Demora cerca de 15 minutos. Estamos a testar a app, não a ti: se algo não se percebe, a falha é nossa e é isso que queremos saber.</p>
  <h2>Experimenta</h2><p>Vai à app e volta aqui pelo botão "Teste", no topo. As tuas respostas ficam guardadas neste navegador.</p>
  <div class="tar">${TAREFAS.map(([k,t])=>`<label><input type="checkbox" id="t_${k}"><span>${t}</span></label>`).join('')}</div>
  <h2>Conta como foi</h2>
  ${PERGUNTAS.map(([k,p,o])=>o?`<div class="perg" role="group" aria-labelledby="l_${k}"><p class="lab" id="l_${k}">${p}</p><div class="esc">${o.map(x=>`<button class="chip" data-t="${k}" data-o="${x}" aria-pressed="false">${x}</button>`).join('')}</div></div>`:`<div class="perg"><label class="n" for="p_${k}">${p}</label><textarea id="p_${k}"></textarea></div>`).join('')}
  <h2>Envia as respostas</h2><p>Nada é enviado sozinho. Copia o texto e manda-o por mensagem a quem te pediu o teste. É isto que vai:</p>
  <textarea id="t-texto" readonly aria-label="Texto com as tuas respostas"></textarea>
  <div class="row"><button class="btn" id="t-copiar">Copiar as respostas</button><button class="btn alt" id="t-fim">Esconder o teste</button></div><p class="note" id="t-aviso" aria-live="polite"></p></section></div>`,
  preencher(){
    TAREFAS.forEach(([k])=>{$('#t_'+k).checked=!!R['t_'+k]});
    PERGUNTAS.forEach(([k,,o])=>{if(!o)$('#p_'+k).value=R[k]||'';else document.querySelectorAll(`[data-t="${k}"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===R[k]))});
    mostra();
  }
};
document.addEventListener('input',e=>{const id=e.target.id||'';
  if(id.startsWith('p_'))R[id.slice(2)]=e.target.value;else if(id.startsWith('t_'))R[id]=e.target.checked;else return;
  guarda();mostra()});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.t){R[b.dataset.t]=b.dataset.o;guarda();document.querySelectorAll(`[data-t="${b.dataset.t}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));mostra()}
  else if(b.id==='t-copiar'){mostra();const a=$('#t-aviso'),t=$('#t-texto');
    // o texto fica logo selecionado, para o caso de o navegador recusar ou não responder
    t.focus();t.select();a.textContent='O texto está selecionado. Se não ficar copiado, copia-o tu e cola-o numa mensagem.';
    try{await navigator.clipboard.writeText(texto());a.textContent='Copiado. Agora cola numa mensagem e envia.'}catch{}}
  else if(b.id==='t-fim'){R.ativo=false;guarda();menu();location.hash='hoje'}
});
menu();
}
