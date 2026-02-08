import fetch from 'node-fetch';

async function obtenirInspiration() {
    console.log('--- Test de connexion au Web... ---');
    
    try {
        const response = await fetch('https://www.google.com');
        
        if (response.ok) {
            console.log('\nSuccès ! Votre terminal est bien connecté à Internet.');
            console.log('Statut de la réponse :', response.status); // Affiche 200
        }
        
        console.log('\n--- Analyse terminée avec succès ---');
    } catch (error) {
        console.log('Erreur de connexion :', error.message);
    }
}

obtenirInspiration();
