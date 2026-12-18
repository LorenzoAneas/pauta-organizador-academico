import {test} from 'node:test';
import assert from 'node:assert/strict';
import {STORAGE_KEY,loadTasks,saveTasks} from '../dist/storage.js';
const task={id:'a',title:'Lista',subject:'Cálculo',due:'2026-12-17',priority:'alta',completed:false};
function memory(){const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};}
test('RF08: armazenamento ausente retorna lista vazia',()=>assert.deepEqual(loadTasks(memory()),[]));
test('RF08: salva e restaura dados e situação',()=>{const s=memory();saveTasks(s,[{...task,completed:true}]);assert.deepEqual(loadTasks(s),[{...task,completed:true}]);});
test('RF08: JSON corrompido preservado',()=>{const s=memory();s.setItem(STORAGE_KEY,'{quebrado');assert.throws(()=>loadTasks(s));assert.equal(s.getItem(STORAGE_KEY),'{quebrado');});
test('RF08: estrutura inválida, situação e ID duplicado rejeitados',()=>{for(const value of [{},[{}],[{...task,completed:'sim'}],[task,task]])assert.throws(()=>loadTasks({getItem:()=>JSON.stringify(value)}));});
test('RF08: exceção de leitura produz erro legível',()=>assert.throws(()=>loadTasks({getItem(){throw Error('bloqueado');}}),/preservados/));
test('RF08: exceção de gravação não reporta sucesso',()=>assert.throws(()=>saveTasks({setItem(){throw Error('quota');}},[task]),/Nenhuma alteração foi confirmada/));
test('RF08: lista inválida não sobrescreve dados existentes',()=>{const s=memory();saveTasks(s,[task]);assert.throws(()=>saveTasks(s,[{...task,title:''}]));assert.deepEqual(loadTasks(s),[task]);});
