/* Audit statique local : node tests-audit.js */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const root = __dirname;
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
const idSet = new Set(ids);
const refs = [...js.matchAll(/\$\("([A-Za-z][\w-]*)"\)/g)].map(m => m[1]);
const missing = [...new Set(refs.filter(id => !idSet.has(id)))];
const required = ['index.html','styles.css','app.js','sw.js','manifest.webmanifest','assets/icon.svg'];
const missingFiles = required.filter(file => !fs.existsSync(path.join(root,file)));
execFileSync('node', ['--check', path.join(root,'app.js')], {stdio:'pipe'});
execFileSync('node', ['--check', path.join(root,'sw.js')], {stdio:'pipe'});
if (duplicates.length || missing.length || missingFiles.length) {
  console.error({duplicates, missing, missingFiles});
  process.exit(1);
}
if (!manifest.name || !manifest.start_url || !sw.includes('mmdj-funct-v9')) throw new Error('PWA metadata/cache version inconsistency');
for (const id of ['exportBackup','importBackup','backupStatus']) if (!idSet.has(id)) throw new Error('Backup UI missing: '+id);
if (!js.includes('function exportBackup()') || !js.includes('async function importBackup(file)')) throw new Error('Backup handlers missing');
if (!js.includes('distractors.slice(0,3)')) throw new Error('Exam distractors missing');
console.log('OK — syntaxe JS/service worker, identifiants HTML, fichiers, métadonnées PWA, sauvegarde et QCM contrôlés.');
console.log('NOTE — audit statique uniquement ; ne valide pas la justesse de chaque résultat mathématique ni les essais sur appareils réels.');
