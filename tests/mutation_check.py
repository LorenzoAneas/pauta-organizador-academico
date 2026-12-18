"""Altera SOMENTE cópias temporárias. Não representa bugs da implementação entregue."""
from pathlib import Path
import tempfile, shutil, subprocess, json
root=Path(__file__).resolve().parents[1]
mutants=[('M1_hoje_atrasado','core.js','task.due < today','task.due <= today'),('M2_sem_trim','core.js','input.title.trim()', 'input.title'),('M3_concluida_atrasada','core.js','!task.completed && task.due < today','task.due < today')]
results=[]
for name,file,old,new in mutants:
 with tempfile.TemporaryDirectory(prefix='pauta-mut-') as folder:
  p=Path(folder)
  for item in ['dist','tests']:shutil.copytree(root/item,p/item)
  shutil.copyfile(root/'package.json',p/'package.json')
  target=p/'dist'/file;text=target.read_text();assert old in text
  target.write_text(text.replace(old,new,1))
  result=subprocess.run(['node','--test','--test-reporter=tap','tests/core.test.js','tests/storage.test.js'],cwd=p,text=True,capture_output=True)
  (root/'docs/evidencias'/f'{name}.tap').write_text(result.stdout+result.stderr)
  results.append({'mutation':name,'exit_code':result.returncode,'detected':result.returncode!=0})
(root/'docs/evidencias/mutacao.json').write_text(json.dumps(results,indent=2))
print(json.dumps(results,indent=2))
assert all(r['detected'] for r in results)
