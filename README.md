# Atelier Roudayna Abidi

Application Angular pour la gestion des ateliers avec intégration backend.

## 🎯 Fonctionnalités

- **CRUD Complet**: Créer, lire, modifier et supprimer des ateliers
- **Validation des données**: 
  - ID: minimum 5 caractères
  - Nom: email valide obligatoire
  - Email Formateur: email valide obligatoire
  - Nombre de participants: supérieur à 15
  - Statique: booléen (par défaut true)
- **Intégration Backend**: Connexion à `http://localhost:3000/suggestions`
- **Interface utilisateur** intuitive avec Angular 18

## 📋 Prérequis

- Node.js (v18 ou supérieur)
- npm (v9 ou supérieur)
- Backend API running sur `http://localhost:3000`

## 🚀 Installation

\`\`\`bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm start

# La application sera accessible sur http://localhost:4200
\`\`\`

## 🛠 Commandes disponibles

- \`npm start\` - Lance le serveur de développement
- \`npm build\` - Compile le projet pour la production
- \`npm test\` - Lance les tests unitaires
- \`npm watch\` - Lance le build en mode watch

## 📁 Structure du projet

\`\`\`
src/
├── app/
│   ├── components/
│   │   ├── atelier-add/        # Formulaire d'ajout d'atelier
│   │   └── atelier-list/       # Affichage et gestion de la liste
│   ├── services/
│   │   └── atelier.service.ts  # Service HTTP pour les ateliers
│   ├── models/
│   │   └── atelier.model.ts    # Interface Atelier
│   ├── app.module.ts           # Module principal
│   ├── app-routing.module.ts   # Configuration du routage
│   └── app.component.ts        # Composant racine
├── index.html
├── main.ts
└── styles.css
\`\`\`

## 🔗 Backend API

L'application communique avec le backend via:
- **URL**: \`http://localhost:3000/suggestions\`
- **Méthodes supportées**:
  - \`GET /suggestions\` - Récupérer tous les ateliers
  - \`POST /suggestions\` - Créer un nouvel atelier
  - \`GET /suggestions/:id\` - Récupérer un atelier spécifique
  - \`PUT /suggestions/:id\` - Mettre à jour un atelier
  - \`DELETE /suggestions/:id\` - Supprimer un atelier

## 📝 Modèle de données

\`\`\`typescript
interface Atelier {
  id: string;              // Identifiant unique (min 5 caractères)
  nom: string;             // Email valide
  emailFormatear: string;  // Email du formateur
  nbParticipant: number;   // Nombre de participants (> 15)
  static: boolean;         // Statut (par défaut true)
}
\`\`\`

## 🎓 Guide d'utilisation

1. **Voir la liste des ateliers**: Accédez à la page \`/ateliers\`
2. **Ajouter un atelier**: Cliquez sur "Ajouter un Atelier" et remplissez le formulaire
3. **Modifier un atelier**: Sélectionnez un atelier et cliquez sur "Modifier"
4. **Supprimer un atelier**: Sélectionnez un atelier et cliquez sur "Supprimer"

## 🔐 Validation

La validation côté client s'effectue automatiquement lors de:
- L'ajout d'un nouvel atelier
- La modification d'un atelier existant

Les messages d'erreur de validation s'affichent sous le formulaire.

---

**Auteur**: Roudayna Abidi

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
