# Gestion de Projets Freelance (React)

## Description

Application web pour la gestion de projets freelance. Elle permet à un consultant de centraliser ses projets, suivre leur avancement et calculer ses revenus.  

Le projet est développé avec *React 18+, **Redux* pour la gestion d'état et *React Router* pour la navigation. Le style est réalisé avec *Bootstrap* 

## Fonctionnalités

### Gestion des projets
- Ajouter / modifier / supprimer un projet
- Champs: client, titre, budget, deadline, statut, priorité, description, revenu
- Statuts: Devis, En cours, En attente, Terminé, Annulé
- Priorités: Basse, Moyenne, Haute, Urgente
- Filtre par statut et priorité
- Dashboard: revenu total, budget en cours, nombre de projets, taux de réussite

### Suivi
- Changement rapide de statut.
- Filtrage par statut et priorité.
- Badges colorés selon le statut.

### Statistiques
- Revenu total des projets terminés.
- Budget en cours (projets En cours + En attente).
- Nombre de projets actifs.
- Taux de réussite : (Terminé / (Terminé + Annulé)) × 100.


### Pages

1. / : Landing page (présentation, équipe, accès application)
2. /dashboard : Tableau de bord (KPI, derniers projets)
3. /projets : Liste des projets avec filtres
4. /projets/ajouter : Formulaire de création
5. /projets/modifier/:id : Formulaire d'édition

## Technologies

- **React 18+** (Composants fonctionnels et Hooks)
- **Redux Toolkit** (Gestion d'état)
- **React Router v6+** (Navigation)
- **Bootstrap 5** (UI et styles)
- **Axios** (Requêtes HTTP)
- **JSON Server** (API mock locale)

## API 

|Méthode |Endpoin   | Description     
|--------|---------|----------------------------|
- GET    /projets     : Liste des projets
- POST   /projets     : Création
- PUT    /projets/:id : Modification
- DELETE /projets/:id : Suppression

## Démarrage local
1. npm install
2. npm run server (ouvre json-server sur http://localhost:2222)
3. npm start (ouvre React sur http://localhost:3000)



