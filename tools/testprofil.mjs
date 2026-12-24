// Räumt das Browser-Testprofil eines Prüflaufs weg, egal wie der Lauf endet: normal, mit
// process.exit(), nach einem Fehler oder mit Strg+C. Direkt nach dem Start von Chrome aufrufen:
//   raeumeProfilAuf(prof, ch);
// Chrome gibt die Dateien unter Windows erst kurz nach dem Beenden frei, deshalb mehrere Versuche.
import fs from 'fs';

const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

export function raeumeProfilAuf(prof, ch) {
    process.on('exit', () => {
        try { ch?.kill(); } catch { /* läuft schon nicht mehr */ }
        for (let i = 0; i < 50 && fs.existsSync(prof); i++) {
            try { fs.rmSync(prof, { recursive: true, force: true }); } catch { /* noch gesperrt */ }
            if (fs.existsSync(prof)) pause(200);
        }
        if (fs.existsSync(prof)) console.error('Testprofil blieb liegen, bitte von Hand löschen: ' + prof);
    });
    if (process.listenerCount('SIGINT') === 0) process.on('SIGINT', () => process.exit(130));
}
