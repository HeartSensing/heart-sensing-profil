import { exec } from 'child_process';

console.log('--- 🚀 Activation de la Sentinelle Stratégique ---');
console.log('Le système va scanner et analyser le web toutes les 60 secondes.\n');

function cycleDeVeille() {
    console.log(`\n[${new Date().toLocaleTimeString()}] Lancement du cycle...`);

    // On lance d'abord le radar, puis l'analyseur
    exec('node veille_strategique.js && node analyseur.js', (error, stdout, stderr) => {
        if (error) {
            console.error(`❌ Erreur cycle : ${error.message}`);
            return;
        }
        console.log(stdout);
        console.log('--- ⏳ En attente du prochain cycle... ---');
    });
}

// Lancement immédiat puis toutes les 60 000 ms (1 minute)
cycleDeVeille();
setInterval(cycleDeVeille, 60000);
