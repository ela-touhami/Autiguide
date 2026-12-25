# Autiguide

Plateforme de détection précoce et de suivi personnalisé du développement de l'enfant autiste.

## Stack technique

| Couche | Technologie |
|---|---|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS |
| Backend | Spring Boot 3.2 + Java 17 + Spring Security |
| Base de données | MySQL 8 (schéma géré par Hibernate) |
| IA | Google Gemini 2.0 Flash |

## Structure du dépôt

```
Autiguide/
├── frontend/        React + Vite (interface parent & admin)
├── backend/         Spring Boot (API REST + intégration IA)
├── database/        Documentation du schéma MySQL
└── README.md
```

## Fonctionnalités principales

- Authentification parent / administrateur
- Gestion des profils enfants
- Questionnaire M-CHAT adapté par tranche d'âge
- Calcul automatique du score et niveau de risque
- Génération de plan personnalisé par IA (Gemini)
- Suivi journalier avec conseils IA
- Tableau de bord et visualisation des résultats
- Interface d'administration complète

## Lancement en développement

### Prérequis
- Java 17+
- Node.js 18+
- MySQL 8 (WAMP / XAMPP / natif)
- Clé API Google Gemini

### Backend

```bash
cd backend
cp src/main/resources/application.properties.example src/main/resources/application.properties
# Renseigner les valeurs dans application.properties
mvn spring-boot:run
# Démarre sur http://localhost:8082
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Démarre sur http://localhost:5173
# Le proxy /api redirige automatiquement vers http://localhost:8082
```

## Configuration

Copier `backend/src/main/resources/application.properties.example`
en `backend/src/main/resources/application.properties` et renseigner :

- `spring.datasource.username` / `spring.datasource.password`
- `gemini.api.key` (obtenir sur [Google AI Studio](https://aistudio.google.com/))

> `application.properties` est listé dans `.gitignore` et ne sera jamais commité.

## Comptes de démonstration

Créer les comptes initiaux via les endpoints de test disponibles dans `TestController` :

```
POST /api/test/admin    → crée un compte admin
POST /api/test/parent   → crée un compte parent de test
```

## Sécurité

- Aucun secret n'est présent dans ce dépôt
- `application.properties` exclu de git
- La clé Gemini doit être régénérée avant tout partage
