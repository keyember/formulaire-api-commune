# 📋 Formulaire API Commune

Un formulaire interactif utilisant l'API Géo de data.gouv.fr pour récupérer automatiquement les communes en fonction du code postal saisi.

## ✨ Fonctionnalités

- ✅ Champ de saisie du code postal (5 chiffres)
- ✅ Select dynamique rempli avec les communes via l'API
- ✅ Récupération automatique au départ du champ (événement `blur`)
- ✅ Gestion des erreurs et des cas vides
- ✅ UI responsive et accessible
- ✅ Indicateur de chargement pendant l'appel API

## 🛠️ Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Stylisation responsive
- **JavaScript (ES6+)** - Logique asynchrone avec `fetch()` et `async/await`
- **API Geo** - https://geo.api.gouv.fr/

## 📦 Installation

### Prérequis
- Un navigateur moderne (Chrome, Firefox, Safari, Edge)
- Aucune dépendance externe

### Démarrage rapide

1. Clonez le repository :
```bash
git clone https://github.com/keyember/formulaire-api-commune.git
cd formulaire-api-commune
```

2. Ouvrez `index.html` dans votre navigateur (ou utilisez un serveur local) :
```bash
# Avec Python 3
python -m http.server 8000

# Ou avec Node.js
npx http-server
```

3. Accédez à `http://localhost:8000`

## 📖 Utilisation

1. Entrez un code postal valide (ex: `75000`, `13000`, `69000`)
2. Quittez le champ (blur) pour déclencher l'appel API
3. Le select se remplit automatiquement avec les communes disponibles
4. Sélectionnez la commune désirée

### Exemples de codes postaux
- **75000** - Paris (1 commune)
- **13000** - Marseille (1 commune)
- **69000** - Lyon (1 commune)
- **75001** - Paris 1er arrondissement
- **13013** - Marseille 13e arrondissement

## 🔧 Code JavaScript clé

```javascript
// Récupération de la commune au blur du champ code postal
zipInput.addEventListener("blur", async function() {
  const codePostal = this.value.trim();
  
  if (!codePostal || codePostal.length !== 5) return;

  cityInput.disabled = true;
  cityInput.innerHTML = "<option value=''>Chargement...</option>";

  try {
    // Appel API Geo
    const response = await fetch(
      `https://geo.api.gouv.fr/communes?codePostal=${codePostal}`
    );
    const communes = await response.json();

    cityInput.innerHTML = '<option value="">Choisissez une commune</option>';
    
    if (communes.length === 0) {
      cityInput.disabled = false;
      return;
    }

    // Remplissage du select
    communes.forEach((commune) => {
      const option = new Option(commune.nom, commune.code);
      cityInput.appendChild(option);
    });
    
    cityInput.disabled = false;
  } catch (error) {
    console.error("Erreur API:", error);
    cityInput.innerHTML = '<option value="">Erreur de chargement</option>';
    cityInput.disabled = false;
  }
});
```

## ⚠️ Points importants

### Déboguer l'API

Si les communes ne s'affichent pas :
1. Ouvrez la Console Dev (F12)
2. Testez l'URL directement : `https://geo.api.gouv.fr/communes?codePostal=75000`
3. Vérifiez que le code postal a 5 chiffres
4. Vérifiez les logs dans la console

## 📚 Ressources

- [API Géo - Documentation officielle](https://geo.api.gouv.fr/decoupage-administratif/communes)
- [Guides data.gouv.fr](https://guides.data.gouv.fr/reutiliser-des-donnees/utiliser-les-api-geographiques/utiliser-lapi-decoupage-administratif)
- [MDN - Fetch API](https://developer.mozilla.org/fr/docs/Web/API/Fetch_API)
- [MDN - async/await](https://developer.mozilla.org/fr/docs/Learn/JavaScript/Asynchronous/Promises)

## 🎯 Améliorations possibles

- [ ] Ajouter un debounce pour limiter les appels API
- [ ] Valider le code postal avec une regex
- [ ] Ajouter du CSS pour une meilleure UX
- [ ] Gérer les codes postaux avec plusieurs communes
- [ ] Ajouter un endpoint pour les départements/régions
- [ ] Implémenter une recherche par nom de commune
- [ ] Tester avec des bibliothèques comme Vitest/Jest

## 📝 Licence

Ce projet est libre d'utilisation.

## 👤 Auteur

Créé par [keyember](https://github.com/keyember)

## 💬 Support

En cas de problème avec l'API ou le formulaire, consultez :
- La section [Issues](https://github.com/keyember/formulaire-api-commune/issues)
- La [documentation de l'API Geo](https://geo.api.gouv.fr/)
- Vérifiez que votre code postal existe en France métropolitaine
