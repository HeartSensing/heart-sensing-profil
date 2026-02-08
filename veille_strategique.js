import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
import fs from 'fs'; // Pour manipuler les fichiers

async function radarAmeliore() {
    console.log('--- 📡 Scan en cours + Archivage ---');
    
    try {
        const response = await fetch('https://news.google.com/topstories?hl=fr&gl=FR&ceid=FR:fr');
        const html = await response.text();
        const $ = cheerio.load(html);
        
        // Nouvelle cible plus précise pour les titres
        let rapport = `RAPPORT DE VEILLE - ${new Date().toLocaleString()}\n\n`;
        
        $('article h3').each((i, el) => {
            if (i < 5) {
                const titre = `${i + 1}. ${$(el).text()}`;
                console.log(titre);
                rapport += titre + '\n';
            }
        });

        // CRÉATION DU FICHIER : Votre archive personnelle
        fs.writeFileSync('rapport_veille.txt', rapport);
        
        console.log('\n--- ✅ Rapport enregistré dans rapport_veille.txt ---');
    } catch (error) {
        console.log('❌ Erreur :', error.message);
    }
}

radarAmeliore();
