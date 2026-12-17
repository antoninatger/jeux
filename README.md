# Jeux

Jeux et outils pédagogiques d'Antonin Atger (esprit critique, désinformation, arnaques, rhétorique).
Ils se jouent sur **https://antoninatger.com/jeux/**, sans inscription ni installation.

## En accès libre

| Jeu ou outil | Dossier / fichier | Adresse |
|---|---|---|
| Fakemètre — vérifier une information source par source | dépôt à part : [antoninatger/fakemetre](https://github.com/antoninatger/fakemetre) | `/jeux/fakemetre/` |
| Radar'naque — repérer les arnaques (SMS, e-mails, faux conseiller, deepfakes) | `radarnaque/` | `/jeux/radarnaque/` |
| Agorateur — procédés rhétoriques et sophismes, avec son dojo et le mode débat | `agorateur/` (`agora/` et `arene-rhetorique/` ne font plus que rediriger) | `/jeux/agorateur/` |
| Planète connaissance — distinguer les faits des opinions (primaire) | `Planète connaissance.html` | `/jeux/Planète connaissance.html` |
| Fausses conversations — faux échanges WhatsApp, SMS, Instagram, X, Facebook | `ressources/faux-messages.html` | `/jeux/fausses-conversations/` |
| Faux documents — une de journal, article, post, affiche, encyclopédie | `ressources/faux-documents.html` | `/jeux/faux-documents/` |
| Frise animée | `ressources/frise-chronologique.html` | `/jeux/frise-animee/` |
| Entre les lignes — deviner une image cachée entre des bandes | `entre-les-lignes/` | `/jeux/entre-les-lignes/` |

Sésame et L'arbre des oursons vivent dans le dépôt du site.

## Les autres jeux

Les autres jeux de la collection sont réservés aux établissements et structures où j'interviens.
Pour les utiliser avec vos élèves : https://antoninatger.com/contact/

## Pour travailler sur le code

HTML, CSS et JavaScript sans framework ni étape de construction : chaque jeu s'ouvre seul.
Les scripts et la traduction ne marchent pas en `file://`, il faut un petit serveur :

```bash
python3 -m http.server 8899
# http://localhost:8899/<jeu>
```

Le site antoninatger.com recopie les jeux libres depuis ce dépôt à chaque construction
(liste dans `site.yaml` → `jeux_copies`, dépôt `antoninatger/site`).
