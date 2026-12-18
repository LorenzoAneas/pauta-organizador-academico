import {test} from 'node:test';
import assert from 'node:assert/strict';
import {selectTasks,createTask,validDate} from '../dist/core.js';
const day='2026-12-17';const t={id:'a',title:'Lista',subject:'Cálculo',due:day,priority:'alta',completed:false};
test('N13: desempate final por ID',()=>assert.deepEqual(selectTasks([{...t,id:'b'},t],{},day).map(x=>x.id),['a','b']));
test('N12: interseção com atraso exclui hoje e concluída vencida',()=>{const xs=[t,{...t,id:'b',due:'2026-12-16'},{...t,id:'c',due:'2026-12-16',completed:true},{...t,id:'d',due:'2026-12-16',subject:'Física'}];assert.deepEqual(selectTasks(xs,{subject:'Cálculo',status:'atrasadas',query:'LISTA'},day).map(x=>x.id),['b']);});
test('N04: data 2026-02-30 rejeitada',()=>assert.equal(validDate('2026-02-30'),false));
test('N01: cadastro aceita pendência passada',()=>assert.equal(createTask([],{...t,due:'2026-12-16'},'novo')[0].due,'2026-12-16'));
