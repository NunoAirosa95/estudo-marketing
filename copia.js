// Levar o progresso de um aparelho para outro, com um código que se copia e cola (página Rever).
{
const $=s=>document.querySelector(s),DIA=/^\d{4}-\d\d-\d\d$/;
// só entra o que a app conhece e no formato certo: o código pode vir estragado ou de outra pessoa
const limpa=x=>{const r={u:Number(x.u)||0};
  if(typeof x.note==='string')r.note=x.note.slice(0,20000);
  if(DIA.test(x.done)&&DIA.test(x.due)){r.done=x.done;r.due=x.due;r.score=Math.max(0,Math.min(4,Math.trunc(Number(x.score))||0));r.box=Math.max(0,Math.min(4,Math.trunc(Number(x.box))||0));
    r.days=(Array.isArray(x.days)?x.days:[]).filter(d=>DIA.test(d)).slice(-400)}
  return r};
window.COPIA={
  html:`<details class="mais" style="margin:44px 0 0"><summary>Levar o progresso para outro aparelho</summary><div><p>Carrega em "Copiar o meu progresso", envia o código a ti próprio e cola-o aqui, no outro aparelho. Vão as lições feitas e as tuas notas. Se a mesma lição estiver nos dois lados, fica a mais recente.</p>
  <label class="n" for="c-cod" style="margin-top:16px">Código</label><textarea id="c-cod" spellcheck="false" placeholder="Cola aqui o código do outro aparelho"></textarea>
  <div class="row" style="margin-top:12px"><button class="btn" id="c-copiar">Copiar o meu progresso</button><button class="btn alt" id="c-juntar">Juntar o código colado</button></div><p class="note" id="c-aviso" aria-live="polite" style="margin-top:12px"></p></div></details>`
};
document.addEventListener('click',async e=>{const id=e.target.closest('button')?.id;
  if(id==='c-copiar'){const t=$('#c-cod'),a=$('#c-aviso');
    if(!Object.keys(APP.ler()).length){a.textContent='Ainda não há progresso para copiar.';return}
    t.value=JSON.stringify({app:'estudo-marketing',p:APP.ler()});t.focus();t.select();a.textContent='O código está selecionado. Se não ficar copiado, copia-o tu.';
    try{await navigator.clipboard.writeText(t.value);a.textContent='Copiado. Cola-o na app do outro aparelho.'}catch{}}
  else if(id==='c-juntar'){let n=0;
    try{const d=JSON.parse($('#c-cod').value.trim());if(d.app!=='estudo-marketing'||!d.p)throw 0;
      const novo={};for(const [k,x] of Object.entries(d.p))if(x&&typeof x==='object')novo[k]=limpa(x);
      n=APP.juntar(novo)}
    catch{$('#c-aviso').textContent='Este código não está completo. Copia-o outra vez, do princípio ao fim.';return}
    APP.mostrar();$('.mais').open=true;$('#c-aviso').textContent=n?(n===1?'Juntei 1 lição.':'Juntei '+n+' lições.'):'Já tinhas tudo o que estava neste código.'}
});
}
