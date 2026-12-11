'use strict';
const $ = selector => document.querySelector(selector);
const icons = {
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6',
  edit:'M4 16L17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM15 5l4 4',
  trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7'
};
function icon(key){
  return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));

const colors = [
  ['Terracota','#eedfd4','#a73522','#fff0d7'],
  ['Azul','#dee5ed','#182e54','#ffe9b7'],
  ['Verde','#dce6db','#095348','#fff5ce'],
  ['Mostarda','#f3e8d2','#efb642','#302526'],
  ['Roxo','#e8e2ee','#49385c','#f6dfe7'],
  ['Coral','#f3e0dc','#ef8775','#362338']
];
const art = [
  '<circle cx="68" cy="55" r="40"/><path fill="#4c211d" d="M0 80Q75 75 110 15L130 100H0"/>',
  '<circle cx="84" cy="29" r="20"/><path fill="#527397" d="M0 84L41 29L100 100H0"/><path fill="#95aebe" d="M0 99L97 39L140 100"/>',
  '<path d="M61 100Q-5 80 15 15Q70 31 61 100M67 79Q55 12 111 3Q115 51 67 79M66 98Q84 58 130 66V99"/>',
  '<path d="M0 90L123 16V35L0 109M25 100L123 45V66L60 100M79 100L123 76V100"/><circle cx="30" cy="36" r="18" fill="#b33b27"/>',
  '<circle cx="61" cy="72" r="57"/><circle cx="61" cy="73" r="39" fill="#765d93"/><circle cx="61" cy="73" r="21"/>',
  '<path d="M0 20Q30 70 60 35T123 35V100H0"/><path fill="#f9d7ab" d="M0 42Q30 92 60 57T123 57V100H0"/>'
];
const labels=['Quero ler','Lendo','Lido'];
const initial=[
  ['Dom Casmurro','Machado de Assis',1,0],['Duna','Frank Herbert',0,1],
  ['Vidas Secas','Graciliano Ramos',2,2],['1984','George Orwell',1,3],
  ['A Metamorfose','Franz Kafka',2,4],['A Hora da Estrela','Clarice Lispector',0,5],
  ['O Cortiço','Aluísio Azevedo',0,3],['O Hobbit','J. R. R. Tolkien',2,1]
].map(([book,author,status,cover],id)=>({id,book,author,status,cover}));
const key='acervo-v1';
let books=initial,filter=-1,selected,removing,timer;
// READ — em uma função assíncrona, substituir a leitura local por:
// const books = await (await fetch('/api/livros')).json();
try { books=JSON.parse(localStorage.getItem(key)) ?? initial; }
catch { $('#storage').textContent='Modo temporário'; }
const dialog=$('dialog'),form=$('form'),fields=form.elements,query=$('#query');
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
$('#covers').innerHTML=colors.map(([name,,base],i)=>
  `<input type="radio" name="cover" value="${i}" aria-label="${name}" title="${name}" style="--base:${base}">`).join('');

function card(item){
  const {id,status,cover}=item;
  const book=escapeText(item.book),author=escapeText(item.author);
  const [,bg,base,fg]=colors[cover];
  return `<article>
    <div class="art" aria-hidden="true" style="--bg:${bg};--base:${base};--fg:${fg}">
      <div class="cover"><svg viewBox="0 0 123 96" fill="currentColor">${art[cover]}</svg>
      <b style="font-size:${book.length>16?14:19}px">${book}</b><small>${author}</small></div>
    </div>
    <div class="info"><h3>${book}</h3><p class="author">${author}</p>
    <div class="row"><span class="status s${status}">${labels[status]}</span>
    <div class="ops">
      <button data-edit="${id}" aria-label="Editar ${book}" title="Editar">${icon('edit')}</button>
      <button data-delete="${id}" aria-label="Excluir ${book}" title="Excluir">${icon('trash')}</button>
    </div></div></div></article>`;
}
function render(){
  const term=normalize(query.value);
  const matches=books.filter(x=>normalize(x.book+' '+x.author).includes(term));
  const subset=i=>matches.filter(x=>i===-1 || x.status===i);
  const visible=subset(filter);
  $('nav').innerHTML=['Todos','Quero ler','Lendo','Lidos'].map((name,i)=>
    `<button data-filter="${i-1}" aria-pressed="${filter===i-1}">${name} <span>${subset(i-1).length}</span></button>`).join('');
  $('#books').innerHTML=visible.map(card).join('');
  $('#empty').hidden=visible.length>0;
  $('#empty h2').textContent=books.length?'Nenhum livro encontrado':'Sua estante está vazia';
  $('#reset').textContent=books.length?'Limpar filtros':'Adicionar primeiro livro';
}
function openBook(item,del=false){
  selected=item;
  removing=del;
  $('#title').textContent=del?'Excluir livro?':item?'Editar livro':'Novo livro';
  $('#save').textContent=del?'Excluir':item?'Salvar alterações':'Cadastrar';
  $('#save').classList.toggle('danger',del);
  $('fieldset').hidden=$('fieldset').disabled=del;
  $('#warning').textContent=del?'“'+item.book+'” será removido da estante. Esta ação não poderá ser desfeita.':'';
  fields.book.value=item?.book??'';
  fields.author.value=item?.author??'';
  fields.status.selectedIndex=item?.status??0;
  fields.cover.value=String(item?.cover??0);
  dialog.showModal();
  if(!del) fields.book.focus();
}
function reset(){query.value='';filter=-1;render();}
form.onsubmit=e=>{
  e.preventDefault();
  const item={id:selected?.id??Date.now(),book:fields.book.value.trim(),
    author:fields.author.value.trim(),status:fields.status.selectedIndex,cover:Number(fields.cover.value)};
  if(removing){
    // DELETE — await fetch('/api/livros/'+item.id,{method:'DELETE'});
    books=books.filter(x=>x.id!==item.id);
  }else if(selected){
    // UPDATE — await fetch('/api/livros/'+item.id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)});
    books=books.map(x=>x.id===item.id?item:x);
  }else{
    // CREATE — await fetch('/api/livros',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)});
    books.unshift(item);
  }
  try{localStorage.setItem(key,JSON.stringify(books));}
  catch{$('#storage').textContent='Modo temporário';}
  dialog.close();
  if(removing) render(); else reset();
  const notice=$('#notice');
  notice.textContent=removing?'Livro excluído':selected?'Alterações salvas':'Livro cadastrado';
  notice.hidden=false;
  clearTimeout(timer);
  timer=setTimeout(()=>notice.hidden=true,2400);
};
$('#new').onclick=()=>openBook();
$('#reset').onclick=()=>books.length?reset():openBook();
query.oninput=render;
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  const d=button.dataset;
  if('close' in d)dialog.close();
  if('filter' in d){filter=Number(d.filter);render();$('nav [aria-pressed=true]').focus();}
  if('view' in d){
    $('#books').className=d.view;
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  }
  if('edit' in d||'delete' in d)openBook(books.find(x=>x.id===Number(d.edit??d.delete)),'delete' in d);
});
render();
