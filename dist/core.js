/** Regras de domínio, independentes de DOM, relógio e armazenamento. */
export function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y,m,d] = value.split('-').map(Number);
  if (y < 1 || m < 1 || m > 12 || d < 1) return false;
  const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
  return d <= [31,leap?29:28,31,30,31,30,31,31,30,31,30,31][m-1];
}
export function normalizeTask(input) {
  if (!input || typeof input !== 'object') throw new Error('Tarefa inválida.');
  const title = typeof input.title==='string' ? input.title.trim() : '';
  const subject = typeof input.subject==='string' ? input.subject.trim() : '';
  if (!title || title.length > 120) throw new Error('O título deve ter de 1 a 120 caracteres.');
  if (!subject || subject.length > 120) throw new Error('A disciplina deve ter de 1 a 120 caracteres.');
  if (!validDate(input.due)) throw new Error('Informe uma data de prazo válida.');
  if (!['baixa','media','alta'].includes(input.priority)) throw new Error('Selecione uma prioridade válida.');
  return {title,subject,due:input.due,priority:input.priority};
}
export function isOverdue(task,today) {
  if (!validDate(today)) throw new Error('Data de referência inválida.');
  return !task.completed && task.due < today;
}
export function selectTasks(tasks,{subject='',status='todas',query=''}={},today) {
  if (!validDate(today)) throw new Error('Data de referência inválida.');
  if (!['todas','pendentes','concluidas','atrasadas'].includes(status)) throw new Error('Filtro inválido.');
  const q=query.trim().toLocaleLowerCase('pt-BR');
  return tasks.filter(t => (!subject||t.subject===subject) &&
    (status==='todas'||status==='pendentes'&&!t.completed||status==='concluidas'&&t.completed||status==='atrasadas'&&isOverdue(t,today)) &&
    (!q||t.title.toLocaleLowerCase('pt-BR').includes(q)))
    .sort((a,b)=> a.due.localeCompare(b.due)||a.title.localeCompare(b.title,'pt-BR')||a.id.localeCompare(b.id));
}
function indexOf(tasks,id) {
  const i=tasks.findIndex(t=>t.id===id);
  if (i<0) throw new Error('Tarefa não encontrada.');
  return i;
}
export function createTask(tasks,input,id) {
  if (typeof id!=='string'||!id.trim()||tasks.some(t=>t.id===id)) throw new Error('Identificador inválido ou repetido.');
  return [...tasks,{...normalizeTask(input),id,completed:false}];
}
export function updateTask(tasks,id,input) {
  const i=indexOf(tasks,id), data=normalizeTask(input);
  return tasks.map((t,j)=>j===i ? {...t,...data} : t);
}
export function toggleTask(tasks,id) {
  const i=indexOf(tasks,id);
  return tasks.map((t,j)=>j===i ? {...t,completed:!t.completed} : t);
}
export function deleteTask(tasks,id,confirmed) {
  indexOf(tasks,id);
  return confirmed===true ? tasks.filter(t=>t.id!==id) : [...tasks];
}
export function localToday(now=new Date()) {
  return `${String(now.getFullYear()).padStart(4,'0')}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
