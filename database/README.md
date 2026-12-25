# Base de données – Autiguide

## Technologie
- **SGBD** : MySQL 8+
- **Nom de la base** : `autiguide_db`
- **Gestion du schéma** : Hibernate (`spring.jpa.hibernate.ddl-auto=update`)

Le schéma est créé et mis à jour automatiquement au démarrage de l'application Spring Boot.
Aucun script SQL manuel n'est requis pour l'installation initiale.

## Configuration locale

Copiez `backend/src/main/resources/application.properties.example`
en `backend/src/main/resources/application.properties` et renseignez vos valeurs :

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/autiguide_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=VOTRE_UTILISATEUR_MYSQL
spring.datasource.password=VOTRE_MOT_DE_PASSE_MYSQL
```

## Tables principales

| Table | Description |
|---|---|
| `utilisateurs` | Classe mère (héritage JOINED) |
| `parents` | Comptes parents |
| `admins` | Comptes administrateurs |
| `enfants` | Profils enfants liés à un parent |
| `questionnaires` | Questionnaires par tranche d'âge |
| `questions` | Questions M-CHAT |
| `reponses` | Réponses des parents |
| `resultats` | Scores et niveaux de risque |
| `plans_personnalises` | Plans IA générés par Gemini |
| `suivis_journaliers` | Suivi quotidien de l'enfant |
| `ressources` | Ressources éducatives |

## Prérequis
- MySQL ou WAMP/XAMPP en cours d'exécution sur le port 3306
- Clé API Gemini valide dans `application.properties`

> Le fichier `application.properties` contenant les secrets
> ne doit jamais être commité. Il est listé dans `.gitignore`.
