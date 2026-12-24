// Prüflauf 2.2.1: Kauf-Plugin (KaufPlugin.java) gegen einen nachgebauten Play Store (tools/kauf-nachbau).
// Geprüft wird die gebaute Klasse, vorher also: cd android && gradlew :app:compileReleaseJavaWithJavac
// Start: node tools/pruefen-kauf.mjs [Ordner mit den gebauten Klassen]
import { spawnSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';

const klassen = process.argv[2] || 'android/app/build/intermediates/javac/release/compileReleaseJavaWithJavac/classes';
const quelle = 'tools/kauf-nachbau';
const ziel = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-kauf-'));
const eigene = path.join(ziel, 'app');
const aus = path.join(ziel, 'nachbau');
const paket = 'com/abowarner/pro';
fs.mkdirSync(path.join(eigene, paket), { recursive: true });
fs.mkdirSync(aus);
// Alles, was der Nachbau schreibt, landet mit in diesem Ordner und wird am Ende gelöscht.
const daten = path.join(ziel, 'daten');
fs.mkdirSync(daten);
process.on('exit', () => fs.rmSync(ziel, { recursive: true, force: true }));
// Nur das Kauf-Plugin und BuildConfig, alles andere kommt aus dem Nachbau.
for (const n of fs.readdirSync(path.join(klassen, paket)).filter((x) => /^(KaufPlugin(\$.*)?|BuildConfig)\.class$/.test(x))) fs.copyFileSync(path.join(klassen, paket, n), path.join(eigene, paket, n));
const java = (name) => (process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin', name) : name);
const dateien = fs.readdirSync(quelle, { recursive: true }).filter((n) => String(n).endsWith('.java')).map((n) => path.join(quelle, String(n)));
const c = spawnSync(java('javac'), ['-encoding', 'UTF-8', '-nowarn', '-cp', eigene, '-d', aus, ...dateien], { stdio: 'inherit' });
let code = c.status ?? 1;
if (code === 0) code = spawnSync(java('java'), ['-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Djava.io.tmpdir=' + daten, '-cp', aus + path.delimiter + eigene, 'Lauf'], { stdio: 'inherit' }).status ?? 1;
process.exit(code);
