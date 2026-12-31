---
id: assistants
title: "Connecter Claude, ChatGPT ou Cursor"
sidebar_label: "Assistants"
description: "Connectez Claude, ChatGPT, Claude Code ou Cursor à votre compte LearnQuest, choisissez ce que l’assistant peut voir de votre carte, puis déconnectez-le."
---

# Connecter Claude, ChatGPT ou Cursor

Une fois un assistant connecté, vous pouvez lui demander par exemple « Dans quelle contrée avons-nous le plus joué cette semaine ? » ou « Prépare un quiz de rimes pour demain. » Donnez-lui cette adresse :

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

C’est un serveur MCP, le type d’adresse que ces assistants savent utiliser. La même adresse, avec un bouton pour la copier, se trouve dans [Connexions](https://learnqai.aoneahsan.com/settings/developers).

## Claude

1. Ouvrez les réglages de Claude, puis les connecteurs.
2. Choisissez **Add custom connector** (ajouter un connecteur personnalisé) et collez l’adresse ci-dessus.
3. Connectez-vous à LearnQuest et choisissez ce que Claude peut voir.

## ChatGPT

1. Ouvrez les réglages de ChatGPT et trouvez la page des connecteurs.
2. Créez-en un nouveau avec l’adresse ci-dessus.
3. Connectez-vous à LearnQuest et choisissez ce que ChatGPT peut voir.

Certaines formules de ChatGPT ne permettent pas d’ajouter vos propres connecteurs.

## Claude Code

```bash
claude mcp add --transport http learnquest https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

Tapez ensuite `/mcp`, choisissez learnquest et connectez-vous.

## Cursor

Ouvrez les réglages de Cursor, puis MCP, et ajoutez un nouveau serveur :

```json
{
  "mcpServers": {
    "learnquest": {
      "url": "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp"
    }
  }
}
```

## Que pourra-t-il faire ?

Seulement ce que vous cochez en le connectant. Il peut lire les quêtes, les étapes terminées et vos propres activités. Si vous l’autorisez, il peut aussi écrire un quiz ou donner une quête en devoir à une classe.

- Un quiz qu’il écrit reste un brouillon jusqu’à ce que vous l’approuviez dans LearnQuest.
- Il ne peut rien supprimer tout seul. Il demande, vous recevez un lien vers LearnQuest, et c’est là que vous décidez. Le lien dure dix minutes.
- Il ne reçoit jamais le nom, l’âge, l’avatar ou les amis d’un enfant. Une étape terminée porte un identifiant à la place de l’enfant.

Ce que vous tapez à un assistant va à l’entreprise qui le fabrique : ne mettez donc pas non plus le nom des enfants dans vos questions.

## Le déconnecter

Ouvrez Connexions, trouvez-le sous **Connectés en ce moment** et choisissez **Déconnecter**. Il perd l’accès tout de suite.

## Il dit qu’il n’est pas connecté

- Vérifiez que vous vous êtes connecté avec l’e-mail de votre compte LearnQuest.
- Regardez combien d’assistants vous avez. La formule Gratuit a de la place pour trois.
- Supprimez la connexion des deux côtés, puis ajoutez-la de nouveau.
