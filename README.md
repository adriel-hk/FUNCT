# MMDJ FUNCT V9

Plateforme web pédagogique gratuite en français, conçue comme une base extensible pour l'apprentissage des mathématiques du collège au doctorat.

## Démarrer

- Décompresser l'archive.
- Ouvrir `index.html` dans un navigateur récent avec Internet pour charger Math.js, Nerdamer, Plotly et Tesseract.js depuis leurs CDN.
- Pour l'installation PWA et le service worker, utiliser un serveur web local ou un hébergement HTTPS.

## Modules présents

- Tableau de bord responsive, thème clair/sombre et navigation mobile.
- Parcours de cours d'exemple du collège au doctorat, exercices, corrections, lexique, entraînement chronométré et suivi local.
- Laboratoire : saisie d'expressions, analyse symbolique selon les capacités du moteur, graphiques et étude numérique indicative.
- Calcul symbolique, intégrales numériques par trapèzes, matrices, statistiques, géométrie plane, conversions, arithmétique, dénombrement, vecteurs, nombres complexes, dérivées partielles et surfaces 3D.
- OCR expérimental de texte imprimé sur photo ; les formules doivent être relues et corrigées.
- Impression / enregistrement PDF par le navigateur.
- **V9 :** export et import JSON de la progression et du thème ; QCM d'entraînement avec plusieurs choix de réponse générés depuis la banque d'exercices.

## Sauvegarde

Dans « Ma progression », utiliser « Exporter ma sauvegarde » pour télécharger un fichier JSON. Sur un autre appareil, choisir « Importer une sauvegarde ». L'import remplace la progression locale actuelle après confirmation. Garder le fichier de sauvegarde privé ; il contient l'historique d'apprentissage.

## Audit technique

Depuis le dossier du projet, exécuter :

```bash
node tests-audit.js
```

Ce contrôle vérifie la syntaxe JavaScript et du service worker, les références statiques aux identifiants HTML, les fichiers essentiels, les métadonnées PWA, et la présence des nouvelles fonctions de sauvegarde et de QCM.

## Limites importantes

MMDJ FUNCT V9 n'est pas un moteur mathématique universel et ne peut pas être présentée comme entièrement validée pour tous les programmes du collège au doctorat.

- Les contenus de cours et exercices restent une sélection d'exemples, pas une couverture exhaustive des programmes officiels du Cameroun ou d'autres pays.
- Les résultats de recherche symbolique dépendent de Nerdamer et peuvent être partiels ou échouer sur des expressions complexes.
- Les racines, tableaux de signes, variations, limites et graphes numériques sont des estimations ; ils ne constituent pas des démonstrations.
- L'intégrale définie est approchée par une méthode numérique.
- L'OCR Tesseract vise le texte imprimé général et n'est pas un moteur fiable de reconnaissance de formules manuscrites.
- Les preuves formelles, la géométrie dynamique complète, la résolution générale des EDP et la validation scientifique des contenus ne sont pas fournies.
- Les bibliothèques chargées par CDN nécessitent une connexion Internet ; le cache PWA ne met pas ces moteurs externes en cache.
- L'audit statique ne remplace pas les tests de calculs de référence ni les essais sur appareils Android, iOS et ordinateurs.

## Avant publication

1. Faire relire les cours et corrigés par des enseignants.
2. Comparer chaque calcul important à des résultats de référence indépendants.
3. Tester les fonctions sur plusieurs versions de Chrome/Android et sur ordinateur.
4. Vérifier l'accessibilité, les performances et le comportement hors connexion.
5. Préparer une politique de confidentialité si une version future collecte des données ou ajoute des services distants.

## Gratuité et confidentialité

Aucun compte ni backend n'est requis. La progression et le thème restent dans le stockage local du navigateur, sauf export volontaire par l'utilisateur. Aucun abonnement n'est intégré. Les CDN tiers reçoivent toutefois les requêtes nécessaires au chargement de leurs bibliothèques.
