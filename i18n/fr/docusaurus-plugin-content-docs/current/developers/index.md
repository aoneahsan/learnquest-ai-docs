---
id: index
slug: /developers
title: "Connecter LearnQuest à une autre appli"
sidebar_label: "Vue d’ensemble"
description: "Quatre façons de laisser une autre appli lire votre carte LearnQuest : clés d’accès, assistants, webhooks et calendriers, et ce qui ne sort jamais sur un enfant."
---

# Connecter LearnQuest à une autre appli

Un parent ou un enseignant peut laisser une autre appli lire sa carte ou créer des activités pour lui. Il y a quatre façons de le faire, et toutes se trouvent dans [Compte, Connexions](https://learnqai.aoneahsan.com/settings/developers).

| Vous voulez | Utilisez | Commencer ici |
|---|---|---|
| Interroger Claude, ChatGPT ou Cursor sur la semaine | Un assistant | [Connecter un assistant](/developers/assistants) |
| Lire votre carte depuis votre propre script | Une clé d’accès | [Utiliser l’API](/developers/api) |
| Savoir tout de suite qu’une étape est terminée | Un webhook | [Recevoir des webhooks](/developers/webhooks) |
| Voir les échéances dans votre calendrier | Un lien de calendrier | [Plus bas](#due-dates-in-your-calendar) |

## Qu’est-ce qui sort de LearnQuest au sujet d’un enfant ?

Les étapes terminées, et rien qui dise à qui elles sont. Chaque étape indique la contrée, d’une à trois étoiles, le jour, et un identifiant d’élève créé pour votre compte seul. Un autre guide du même enfant voit un identifiant différent.

Un nom, un âge, un avatar, un ami ou un encouragement ne sort jamais, par aucune des quatre façons.

## Que peut connecter chaque formule ?

| | Gratuit | Famille et Classe |
|---|---|---|
| Clés d’accès | 5 | 25 |
| Adresses de webhooks | 3 | 20 |
| Assistants connectés | 3 | 10 |
| Liens de calendrier | 3 | 10 |
| Requêtes par jour, clés et assistants réunis | 5,000 | 50,000 |

Vos propres chiffres sont dans l’onglet Utilisation. Le compte lié d’un ado ne peut pas créer de connexions.

## Les échéances dans votre calendrier {#due-dates-in-your-calendar}

Les enseignants peuvent créer un lien qui montre chaque quête donnée en devoir, à la date de son échéance. Dans Connexions, ouvrez Calendrier et choisissez **Créer un lien**. Collez-le ensuite là où votre calendrier ajoute un calendrier à partir d’une adresse web.

Google, Apple et Outlook décident de la fréquence à laquelle ils regardent : une nouvelle échéance peut donc mettre des heures à apparaître. Toute personne qui a le lien peut lire ces dates. S’il circule, désactivez-le et créez-en un autre.

## Garder le tout en sécurité

- Activez la [connexion en deux étapes](/guides/two-step-sign-in). Ensuite, créer ou afficher une clé demande un nouveau code.
- Donnez à chaque script sa propre clé. Vous pourrez alors en désactiver une sans casser les autres.
- Nous vous envoyons un e-mail quand une clé est créée, qu’une appli se connecte ou qu’une adresse de webhook est ajoutée. Si ce n’était pas vous, ouvrez Connexions et désactivez-la.
