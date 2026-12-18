import {normalizeTask} from './core.js';
export const STORAGE_KEY='pauta.tarefas.v1';
function validateList(value) {
  if (!Array.isArray(value)) throw new Error('Formato de dados inválido.');
  const seen=new Set();
  return value.map(t=>{
    if (!t||typeof t.id!=='string'||!t.id.trim()||seen.has(t.id)||typeof t.completed!=='boolean') throw new Error('Registro salvo inválido ou repetido.');
    seen.add(t.id);
    return {...normalizeTask(t),id:t.id,completed:t.completed};
  });
}
export function loadTasks(storage) {
  try {
    const raw=storage.getItem(STORAGE_KEY);
    return raw===null?[]:validateList(JSON.parse(raw));
  } catch {throw new Error('Não foi possível ler as tarefas salvas. Os dados foram preservados. Verifique o armazenamento do navegador antes de continuar.');}
}
export function saveTasks(storage,tasks) {
  const checked=validateList(tasks);
  try { storage.setItem(STORAGE_KEY,JSON.stringify(checked)); }
  catch {throw new Error('Não foi possível salvar. Nenhuma alteração foi confirmada. Verifique o espaço e as permissões do navegador.');}
}
