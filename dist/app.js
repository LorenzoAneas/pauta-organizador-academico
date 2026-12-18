import {createTask,updateTask,toggleTask,deleteTask,selectTasks,isOverdue,localToday} from './core.js';
import {loadTasks,saveTasks} from './storage.js';
const $=id=>document.getElementById(id);
let tasks=[], storage, blocked=false, editId=null, deleteId=null;
function message(text,error=false){$('message').textContent=text;$('message').className=error?'error':'';$('message').hidden=!text;}
try{storage=window.localStorage;tasks=loadTasks(storage);}catch(e){blocked=true;message(e.message||'Armazenamento indisponível. Nenhum dado foi alterado.',true);}
function commit(next,success){
  if(blocked)throw Error('Gravação bloqueada para preservar os dados. Corrija o armazenamento e recarregue a página.');
  saveTasks(storage,next);tasks=next;render();message(success);
}
function el(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e;}
function button(text,label,action){const b=el('button','',text);b.type='button';b.setAttribute('aria-label',label);b.addEventListener('click',action);b.disabled=blocked;return b;}
function dateLabel(iso){const [y,m,d]=iso.split('-');return `${d}/${m}/${y}`;}
function subjects(){return [...new Set(tasks.map(t=>t.subject))].sort((a,b)=>a.localeCompare(b,'pt-BR'));}
function refreshSubjects(){
 const selected=$('subject-filter').value;$('subject-filter').replaceChildren(new Option('Todas as disciplinas',''));$('subjects').replaceChildren();
 for(const s of subjects()){$('subject-filter').add(new Option(s,s));$('subjects').append(new Option(s,s));}
 $('subject-filter').value=subjects().includes(selected)?selected:'';
}
function render(){
 const today=localToday();refreshSubjects();
 const done=tasks.filter(t=>t.completed).length,late=tasks.filter(t=>isOverdue(t,today)).length;
 $('pending-count').textContent=tasks.length-done;$('today-count').textContent=tasks.filter(t=>!t.completed&&t.due===today).length;$('late-count').textContent=late;$('done-count').textContent=done;
 $('nav-total').textContent=tasks.length;$('nav-late').textContent=late;$('nav-done').textContent=done;
 const status=$('status-filter').value;
 document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===status);b.setAttribute('aria-pressed',String(b.dataset.view===status));});
 $('list-title').textContent={todas:'Todas as tarefas',pendentes:'Tarefas pendentes',atrasadas:'Tarefas atrasadas',concluidas:'Tarefas concluídas'}[status];
 const list=selectTasks(tasks,{subject:$('subject-filter').value,status,query:$('search').value},today);
 $('result-count').textContent=tasks.length?`${list.length} de ${tasks.length} ${tasks.length===1?'tarefa':'tarefas'}`:'Nenhuma tarefa cadastrada';
 $('task-list').replaceChildren();
 for(const t of list){
  const late=isOverdue(t,today),row=el('article','task'+(t.completed?' completed':''));row.dataset.id=t.id;
  const check=button(t.completed?'✓':'',`${t.completed?'Reabrir':'Concluir'}: ${t.title}`,()=>{try{commit(toggleTask(tasks,t.id),t.completed?'Tarefa reaberta.':'Tarefa concluída. Bom trabalho!');}catch(e){message(e.message,true);}});check.className='task-check'+(t.completed?' checked':'');check.setAttribute('aria-pressed',String(t.completed));row.append(check);
  const main=el('div','task-main');main.append(el('h3','',t.title));const meta=el('div','task-meta');meta.append(el('span','subject-pill',t.subject),el('span','priority '+t.priority,{baixa:'Baixa prioridade',media:'Média prioridade',alta:'Alta prioridade'}[t.priority]),el('span','',t.completed?'Concluída':late?'Atrasada':'Pendente'));main.append(meta);row.append(main);
  row.append(el('span','due'+(late?' overdue':''),`${late?'Atrasada · ':t.due===today&&!t.completed?'Hoje · ':''}${dateLabel(t.due)}`));
  const actions=el('div','task-actions');actions.append(button('Editar',`Editar: ${t.title}`,()=>openForm(t)),button('Excluir',`Excluir: ${t.title}`,()=>{deleteId=t.id;$('delete-description').textContent=`Deseja excluir “${t.title}”?`;$('delete-dialog').showModal();}));row.append(actions);$('task-list').append(row);
 }
 $('empty').hidden=!!list.length;
 $('empty').querySelector('h3').textContent=tasks.length?'Nenhuma tarefa por aqui.':'Sua próxima conquista começa aqui.';
 $('empty').querySelector('p').textContent=tasks.length?'Experimente mudar a busca ou limpar os filtros para encontrar suas atividades.':'Adicione uma atividade e deixe seus próximos passos mais claros.';
 $('empty-add').textContent=tasks.length?'Limpar filtros':'Criar minha primeira tarefa';$('empty-add').disabled=blocked&&!tasks.length;
 $('new-task').disabled=blocked;
}
function openForm(task=null){
 editId=task?.id??null;$('task-form').reset();$('form-error').hidden=true;$('dialog-title').textContent=task?'Editar tarefa':'Nova tarefa';
 if(task)for(const name of ['title','subject','due','priority'])$(name).value=task[name];
 $('task-dialog').showModal();$('title').focus();
}
function clearFilters(){$('search').value='';$('subject-filter').value='';$('status-filter').value='todas';render();}
$('new-task').onclick=()=>openForm();$('empty-add').onclick=()=>tasks.length?clearFilters():openForm();
$('close-form').onclick=$('cancel-form').onclick=()=>$('task-dialog').close();
$('task-form').onsubmit=e=>{
 e.preventDefault();const input=Object.fromEntries(new FormData(e.currentTarget));
 try{const next=editId?updateTask(tasks,editId,input):createTask(tasks,input,crypto.randomUUID());commit(next,editId?'Tarefa atualizada.':'Tarefa criada. Seu próximo passo está organizado.');$('task-dialog').close();}
 catch(err){$('form-error').textContent=err.message;$('form-error').hidden=false;}
};
$('cancel-delete').onclick=()=>$('delete-dialog').close();
$('confirm-delete').onclick=()=>{try{commit(deleteTask(tasks,deleteId,true),'Tarefa excluída.');$('delete-dialog').close();}catch(e){message(e.message,true);$('delete-dialog').close();}};
$('search').oninput=render;$('subject-filter').onchange=render;$('status-filter').onchange=render;$('clear-filters').onclick=clearFilters;
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{$('status-filter').value=b.dataset.view;render();});
$('today').textContent=new Date().toLocaleDateString('pt-BR',{weekday:'short',day:'numeric',month:'long'});
// Atualiza os prazos ao voltar à aba; não há notificações em segundo plano.
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
render();
