import fs from 'fs';

function analyserRapport() {
    console.log('--- 🧠 Analyse du rapport en cours ---');

    try {
        // Lecture de ton archive
        const data = fs.readFileSync('rapport_veille.txt', 'utf8');
        
        // Liste des mots-clés à surveiller pour un consultant
        const motsCles = ['IA', 'France', 'Google', 'Guerre', 'Climat', 'Économie'];
        
        console.log('\nRésultats de l\'analyse fréquentielle :');
        console.log('--------------------------------------');

        motsCles.forEach(mot => {
            // On utilise une expression régulière pour compter les occurrences (insensible à la casse)
            const regex = new RegExp(mot, 'gi');
            const count = (data.match(regex) || []).length;
            console.log(`${mot} : ${count} mention(s)`);
        });

        console.log('\n--- ✅ Analyse stratégique terminée ---');
    } catch (error) {
        console.log('❌ Erreur : Le fichier rapport_veille.txt est introuvable. Lancez d\'abord veille_strategique.js !');
    }
}

analyserRapport();
