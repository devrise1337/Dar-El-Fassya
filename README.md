# Dar El Fassya - Site Web Officiel

🌟 **Site web élégant pour l'épicerie fine Dar El Fassya**

Un site web moderne et responsive développé en HTML, CSS et JavaScript, mettant en valeur les produits authentiques et l'expérience unique de Dar El Fassya.

## 🎯 Caractéristiques

### ✨ Design & Interface
- **Design moderne** inspiré de sites premium comme Maymana et Petit Palace
- **Responsive** - Compatible mobile, tablette et desktop
- **Animations fluides** avec des effets de parallaxe
- **Navigation intuitive** avec menu mobile hamburger
- **Vidéo d'arrière-plan** pour une expérience immersive

### 🛍️ Sections Principales
- **Hero Section** - Présentation avec vidéo d'arrière-plan
- **Notre Histoire** - Timeline interactive des moments clés
- **Collections** - Présentation des gammes de produits
- **Expérience** - Services et prestations
- **Contact** - Formulaire de contact et informations

### 🎨 Palette de Couleurs
- **Or élégant** (#D4AF37) - Couleur principale
- **Vert naturel** (#8FBC8F) - Couleur secondaire
- **Bleu marine** (#2c3e50) - Couleur de contraste
- **Blanc & Gris** - Couleurs neutres

## 🚀 Installation & Utilisation

### Prérequis
- Python 3.6+ (pour le serveur de développement)
- Navigateur web moderne

### Démarrage Rapide

1. **Cloner ou télécharger le projet**
   ```bash
   git clone [url-du-repo]
   cd DarElFassya
   ```

2. **Lancer le serveur de développement**
   ```bash
   python server.py
   ```
   
3. **Ouvrir dans le navigateur**
   ```
   http://localhost:8000
   ```

### Options du Serveur

```bash
# Port personnalisé
python server.py --port 3000

# Répertoire personnalisé
python server.py --directory /chemin/vers/site

# Aide
python server.py --help
```

## 📁 Structure du Projet

```
DarElFassya/
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── script.js           # JavaScript interactif
├── server.py           # Serveur de développement
├── jm.mp4             # Vidéo d'arrière-plan
├── public/            # Assets publics
│   └── logo.svg       # Logo SVG
└── README.md          # Documentation
```

## 🎨 Personnalisation

### Couleurs
Modifiez les variables CSS dans `styles.css` :
```css
:root {
  --primary-color: #D4AF37;
  --secondary-color: #8FBC8F;
  --accent-color: #2c3e50;
}
```

### Contenu
- **Textes** : Modifiez directement dans `index.html`
- **Images** : Remplacez les fichiers dans le dossier `public/`
- **Vidéo** : Remplacez `jm.mp4` par votre vidéo

### Animations
Personnalisez les animations dans `script.js` :
```javascript
// Modifier les options d'observation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
```

## 🌐 Fonctionnalités Avancées

### Formulaire de Contact
- Validation côté client
- Messages de notification
- Gestion des erreurs
- Design responsive

### Navigation
- Scroll fluide vers les sections
- Navbar avec effet de transparence
- Menu mobile responsive
- Bouton "Retour en haut"

### Performance
- Lazy loading des images
- Cache des fichiers statiques
- Compression et optimisation
- Headers de sécurité

## 📱 Compatibilité

### Navigateurs Supportés
- ✅ Chrome 70+
- ✅ Firefox 65+
- ✅ Safari 12+
- ✅ Edge 79+

### Appareils
- 📱 Mobile (320px+)
- 📱 Tablette (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1440px+)

## 🚀 Déploiement

### Hébergement Statique
1. **Netlify / Vercel**
   - Glissez-déposez le dossier
   - Configuration automatique

2. **GitHub Pages**
   - Push vers un repo GitHub
   - Activez Pages dans les paramètres

3. **Serveur Web**
   - Apache / Nginx
   - Configuration HTTPS recommandée

### Variables d'Environnement
```bash
# Production
NODE_ENV=production
PORT=80

# Développement
NODE_ENV=development
PORT=8000
```

## 🔒 Sécurité

### Headers de Sécurité
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Cache-Control` optimisé

### Bonnes Pratiques
- Validation des formulaires
- Échappement des données
- HTTPS en production
- CSP (Content Security Policy)

## 📞 Contact & Support

### Informations de Contact
- 📍 **Adresse** : Hay Riad, Rabat, Maroc
- 📞 **Téléphone** : +212 6 61 63 57 89
- 📞 **WhatsApp** : +212 6 61 63 57 89
- 🔗 **Linktree** : https://linktr.ee/darelfassya

### Support Technique
Pour toute question technique ou suggestion d'amélioration, n'hésitez pas à nous contacter.

## 📄 Licence

© 2025 Dar El Fassya. Tous droits réservés.

---

**Développé avec ❤️ pour une expérience utilisateur exceptionnelle**

🌟 *Dar El Fassya - L'authenticité au cœur de chaque produit*