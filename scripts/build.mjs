import { mkdir, copyFile } from 'node:fs/promises';

// Saída explícita: não inclui Base, spec, tickets, testes ou evidências.
const files = ['index.html', 'src/app.js', 'src/content.js', 'src/styles.css'];
await mkdir('dist/src', { recursive: true });
for (const file of files) await copyFile(file, `dist/${file}`);
console.log(`Build estático concluído: ${files.length} arquivos em dist/`);
