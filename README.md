# 🔍 Trust & Truth Extension

## 📋 Description

Extension Chrome pour la vérification automatique de la fiabilité des informations web. Analyse les sites pour détecter les tentatives de phishing et évaluer la fiabilité du contenu.

## ✨ Fonctionnalités

### 🛡️ Détection de Phishing
- **Vérification PhishTank** : API gratuite pour détecter les sites de phishing connus
- **Analyse de Patterns** : Détection intelligente basée sur la structure des URLs
- **Simulation Safe Browsing** : Vérification supplémentaire de sécurité

### 📊 Scores de Fiabilité
- **Score Trust** : Évaluation de la fiabilité du site (0-100)
- **Score Truth** : Évaluation de la véracité du contenu (0-100)

### 🔄 Vérification Automatique
- **Analyse automatique** lors de la navigation
- **Résultats en console** pour le debugging
- **Stockage local** des derniers résultats

## 🚀 Installation

### Méthode 1 : Installation Locale
1. **Téléchargez** l'extension
2. **Ouvrez Chrome** et allez sur `chrome://extensions/`
3. **Activez le "Mode développeur"**
4. **Cliquez sur "Load unpacked"**
5. **Sélectionnez** le dossier de l'extension

### Méthode 2 : Via GitHub
```bash
git clone https://github.com/KakaoL0L/trust.git
cd trust
# Suivez les étapes de la méthode 1
```

## 📖 Utilisation

1. **Installez l'extension** selon la méthode choisie
2. **Naviguez** vers n'importe quel site web
3. **Ouvrez la console** (F12) pour voir les résultats
4. **Consultez les scores** Trust et Truth

## 🧪 Tests

### Sites de Test Recommandés
- **Sites légitimes** : `https://www.google.com`, `https://www.paypal.com`
- **Sites de test** : `https://www.amtso.org/check-desktop-phishing-page/`

### Résultats Attendus
- **Sites légitimes** : Score Trust 85-100, Score Truth 80-100
- **Sites de test** : Score Trust 60-85, Score Truth 70-90

## 🛠️ Structure du Projet

```
trust/
├── README.md           # Ce fichier
├── manifest.json       # Configuration de l'extension
├── background.js       # Service worker (logique principale)
├── content.js          # Script injecté dans les pages
└── icons/              # Icônes de l'extension
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## 🔧 Configuration

### Permissions Requises
- `activeTab` : Accès à l'onglet actif
- `scripting` : Injection de scripts
- `storage` : Stockage local des données
- `host_permissions` : Accès aux sites web

### APIs Utilisées
- **PhishTank API** : Détection de phishing (gratuite)
- **Pattern Analysis** : Analyse locale des URLs
- **Chrome Storage** : Stockage des résultats

## 📊 Scores et Métriques

### Score Trust (0-100)
- **90-100** : Site très fiable
- **70-89** : Site fiable
- **50-69** : Site douteux
- **0-49** : Site suspect

### Score Truth (0-100)
- **90-100** : Contenu très fiable
- **70-89** : Contenu fiable
- **50-69** : Contenu douteux
- **0-49** : Contenu suspect

## 🚨 Sécurité

### ⚠️ Avertissements
- **Ne testez JAMAIS** de vrais sites de phishing
- **Utilisez uniquement** des sites de test officiels
- **Activez Safe Browsing** après les tests

### 🔒 Bonnes Pratiques
- Testez en navigation privée
- N'entrez jamais d'informations personnelles
- Utilisez des VMs pour les tests avancés

## 🔄 Développement

### Prérequis
- Chrome Browser
- Connaissances JavaScript
- Compréhension des APIs web

### Modification
1. **Clonez le repository**
2. **Modifiez les fichiers** selon vos besoins
3. **Testez localement**
4. **Commitez et poussez** les changements

## 📞 Support

### Problèmes Courants
- **Extension ne se charge pas** : Vérifiez manifest.json
- **Erreurs de permissions** : Vérifiez les permissions
- **Scores incorrects** : Vérifiez la console

### Ressources
- [Chrome Extensions Guide](https://developer.chrome.com/docs/extensions/)
- [PhishTank API](https://www.phishtank.com/api_info.php)
- [GitHub Issues](https://github.com/KakaoL0L/trust/issues)

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. **Forker** le projet
2. **Créer** une branche pour votre fonctionnalité
3. **Commiter** vos changements
4. **Pousser** vers la branche
5. **Ouvrir** une Pull Request

## 📈 Roadmap

### Phase 1 ✅ (Actuelle)
- [x] Détection de phishing basique
- [x] Scores Trust et Truth
- [x] Interface console

### Phase 2 🔄 (En cours)
- [ ] Intégration TrustPilot
- [ ] Interface graphique
- [ ] Historique des vérifications

### Phase 3 📋 (Prévue)
- [ ] Vérification IA du contenu
- [ ] Surlignage des phrases douteuses
- [ ] Export des rapports

---

**Développé avec ❤️ pour la sécurité web**

*Dernière mise à jour : 02/08/2025*
