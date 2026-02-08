import shutil
import os

def verifier_espace_disponible(seuil_mo=100):
    # Récupère les statistiques du stockage interne
    total, used, free = shutil.disk_usage("/sdcard")
    
    # Conversion en Mégaoctets
    free_mo = free // (2**20)
    
    print(f"Espace disponible : {free_mo} Mo")
    
    if free_mo < seuil_mo:
        print(f"⚠️ Alerte : Espace insuffisant (Seuil : {seuil_mo} Mo)")
        return False
    else:
        print("✅ Espace suffisant pour l'enregistrement.")
        return True

# Test du script
if __name__ == "__main__":
    if verifier_espace_disponible(50):
        print("Lancement de ia_lecteur.py...")
        # Insérez ici l'appel à votre fonction d'enregistrement
    else:
        print("Action annulée : Veuillez libérer de l'espace.")
