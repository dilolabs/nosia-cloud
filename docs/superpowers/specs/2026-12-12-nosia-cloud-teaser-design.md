# Nosia Cloud — La nuit du 24

Conception du 12 décembre 2026 · Ouverture des inscriptions le jeudi 24 décembre 2026

## Intention

Faire de nosia.cloud le rendez-vous du lancement de Nosia Cloud. En un regard, chacun doit pouvoir comprendre ce que fait l’assistant, quand et où s’inscrire, et comment retrouver le site le jour de l’ouverture. L’unique action principale avant cette date est d’ajouter le lancement à son agenda.

L’affiche remplace les sept sections de l’accueil actuel dans les deux langues. Elle s’adresse à tous. Le contenu porte exclusivement sur Nosia Cloud : les offres sur site, les installations, l’accompagnement sur devis, la documentation technique, le code source, l’ancienne FAQ et le contact commercial disparaissent du parcours. Les exemples concrets de nosia.ai et le langage direct de dilolabs.fr servent de références éditoriales.

## Affiche validée

### Composition

Une photographie pleine page de la Voie lactée au-dessus de sommets enneigés donne son atmosphère à la page. Utiliser [la photographie de la maquette](https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&fm=jpg&q=85), optimisée et hébergée localement. Un voile bleu nuit garantit la lisibilité et s’assombrit vers le bas de l’image. Le paysage est décoratif : il n’identifie aucun site d’hébergement.

1. **En haut.** Logo vert Nosia suivi de « .cloud » à gauche, signature « Une création de Dilolabs » au centre avec lien vers `https://dilolabs.fr/`, choix FR / EN à droite. Sur mobile, la signature passe sous les deux hébergements.
2. **Au centre.** La légende « Ouverture des inscriptions · 2026 » en petites capitales précède le **24.12**, composé en grands chiffres blancs séparés par un point vert pâle. La date est l’élément dominant. Le titre associe « Vos documents » en DM Sans à « prennent la parole. » en Instrument Serif italique. Un court texte précède le bouton clair, arrondi, avec une icône de calendrier.
3. **Sous l’action.** Un seul exemple, signalé comme tel, associe une question, sa réponse et le document cité. Sur grand écran, une flèche relie la question à la réponse sur la même ligne. Sur petit écran, les trois éléments se lisent de haut en bas. La source est illustrative, pas un lien ni un document à charger.
4. **Au pied de l’affiche.** Un filet fin sépare l’exemple de l’invitation à s’inscrire. Les deux pays et leurs hébergeurs ont le même poids visuel. Chaque pays est nommé en plus de son drapeau. Le choix s’effectuera dans l’application ; ces mentions ne sont pas des boutons.

La photographie et la composition occupent au moins la hauteur de la fenêtre. La page s’allonge et défile naturellement dès que le contenu l’exige. L’ambiance nocturne est identique en thème système clair ou sombre. L’ancien sélecteur de thème, le menu d’ancres et le retour en haut n’ont plus de rôle dans cette affiche. Les commandes de validation de la maquette ne font pas partie du site.

Une étoile filante discrète traverse le ciel une seule fois à l’arrivée sur la page, en moins de trois secondes. L’affiche est lisible dès le premier rendu, sans attendre la fin de l’animation. En mode de réduction des animations, le ciel reste fixe.

### Textes

| Élément | Français | Anglais |
|---|---|---|
| Signature | Une création de Dilolabs | Created by Dilolabs |
| Légende | Ouverture des inscriptions · 2026 | Registration opens · 2026 |
| Date affichée | 24.12 | 24.12 |
| Titre | Vos documents *prennent la parole.* | Your documents *have a voice.* |
| Promesse | Interrogez vos notes et vos documents. L’IA de Nosia Cloud vous répond en citant ses sources. | Ask questions about your notes and documents. Nosia Cloud’s AI answers and cites its sources. |
| Action principale | Ajouter à l’agenda | Add to calendar |
| Exemple | « Où aura lieu le prochain atelier ? » | “Where will the next workshop take place?” |
| Réponse | Dans la verrière, au 2ᵉ étage. | In the atrium on the second floor. |
| Source | Compte rendu de réunion · p. 1 | Meeting minutes · p. 1 |
| Invitation | Le 24 décembre, inscrivez-vous sur nosia.cloud et choisissez votre hébergement. | On 24 December, sign up at nosia.cloud and choose where to host your data. |
| Hébergements | France · Scaleway / Suisse · Infomaniak | France · Scaleway / Switzerland · Infomaniak |

Le titre de la page, sa description et le partage social indiquent explicitement « Nosia Cloud » et la date complète dans la langue de la page. La description résume la promesse et le choix d’hébergement. Le visuel de partage reprend le ciel, le nom et la date. La date a également un libellé complet accessible dans les deux langues. Elle ne s’accompagne d’aucune heure ni d’un compte à rebours.

## Parcours et fonctionnement

### Avant l’ouverture

Le visiteur accède à `/` en français ou à `/index-en.html` en anglais. Le sélecteur de langue relie les pages directement. La langue n’impose aucun pays d’hébergement. Le logo revient à l’accueil dans la langue courante.

« Ajouter à l’agenda » est un lien direct vers un fichier iCalendar local de la langue en cours. Selon l’appareil, le navigateur l’ouvre dans une application compatible ou le télécharge. Le visiteur confirme l’import dans son application ; le site n’affiche pas de confirmation de sauvegarde. Aucun formulaire, compte, choix d’hébergeur ni envoi d’e-mail n’est nécessaire.

- Un seul événement : « Ouverture de Nosia Cloud » / « Nosia Cloud launch ». Même identifiant stable dans les deux langues.
- Journée entière du jeudi 24 décembre 2026 : début le 24, fin exclusive le 25, dates sans heure ni fuseau. Aucune alarme imposée.
- La description invite à s’inscrire et présente France · Scaleway et Suisse · Infomaniak. L’adresse `https://nosia.cloud/` figure à la fois dans la description et dans le champ URL.
- Si l’import est indisponible, la date et l’adresse restent lisibles sur la page. Le lien doit fonctionner sans JavaScript.

### Le jour de l’ouverture

La publication de l’application remplace le teaser sur `https://nosia.cloud/` quand les inscriptions sont effectivement prêtes. Il s’agit d’un changement de déploiement, sans activation à minuit, redirection à heure fixe ni logique dépendant de l’horloge du visiteur. Le lien de l’agenda mène ainsi à la même adresse avant et après le lancement. L’application gérera l’inscription et la sélection du pays. Sa réalisation et sa mise en production sont hors du périmètre du teaser.

## Structure du site

- **Pages et traductions.** Les deux entrées Jekyll utilisent une composition Liquid partagée. Les données YAML portent les textes et libellés accessibles. La date d’ouverture est définie une seule fois pour les deux langues et les invitations. Les pages, les métadonnées et les invitations sont produites au moment de la construction du site.
- **Gabarits.** L’en-tête porte la marque et les liens ; le contenu principal regroupe date, titre unique, promesse, action et exemple ; le pied de page présente les deux hébergements. L’ancienne copie est aussi remplacée dans la configuration, les métadonnées sociales et les données structurées. Les URL canoniques et les liens de langue sont conservés. La page 404 reprend l’identité nocturne et propose un retour au teaser en français ou en anglais.
- **Présentation.** Les styles communs portent les couleurs, la mise en page adaptative et l’animation. Photo et polices sont locales, avec leurs licences ou références d’origine. Un fond bleu nuit uni et des polices de repli lisibles prennent le relais en cas de ressource manquante. Les ressources et préférences de l’ancien thème ne doivent pas altérer le rendu. Le contenu, les liens et l’agenda restent fonctionnels si les scripts sont bloqués.

## Critères de validation

1. Construire le site Jekyll dans un dossier de sortie distinct de `_site/`. Examiner les deux accueils, la 404 et les métadonnées produites. Les tests de contenu vérifient l’offre uniquement cloud, les deux hébergements correctement associés, la date et la disparition des anciens appels commerciaux.
2. Vérifier les liens FR/EN, le retour depuis la 404, la signature et les deux fichiers `.ics`. Lire les événements avec un outil compatible iCalendar et confirmer la journée unique du 24, la stabilité de l’identifiant, les accents et l’ouverture de `https://nosia.cloud/`.
3. Comparer les rendus français et anglais sur téléphone dès 320 px, tablette et ordinateur, en paysage et à 200 % de zoom. Aucun texte tronqué ni défilement horizontal. L’ordre de lecture reste identique quand la page s’allonge. La date, le bouton et les deux hébergements restent lisibles.
4. Vérifier le clavier, le lien d’évitement, le focus visible et les noms accessibles. Les cibles interactives font au moins 44 px de haut. Contraste minimal sur les fonds réellement affichés : 4,5:1 pour les textes courants et 3:1 pour les grands textes et les commandes.
5. Vérifier le rendu sans scripts, sans la photographie, sans les polices et avec une ancienne préférence de thème. L’étoile passe une fois en mode normal et ne se déplace pas sous `prefers-reduced-motion`. Les essais couvrent les préférences système claires et sombres.

## Decisions

- Refaire « tout le contenu du site et le design UI/UX » pour en faire « un gros teaser ». Raison : créer un événement autour de l’ouverture.
- « Le futur site ne doit parler que de la version cloud de Nosia ». Raison : concentrer le parcours sur le service accessible en ligne.
- Jeudi 24 décembre 2026, « journée entière » dans l’agenda. Raison : donner une date de rendez-vous sans promettre une heure d’ouverture.
- « Chacun pourra s’inscrire en ligne sur nosia.cloud » et choisir « la version française (chez Scaleway) ou suisse (chez Infomaniak) ». Raison : présenter les deux lieux d’hébergement dès la découverte du service.
- « Oui, avec les maquettes ». Raison : comparer les directions visuelles dans le navigateur avant de retenir le design.
- Avant l’ouverture, l’action principale sera « Ajouter à l’agenda ». Raison : mémoriser le rendez-vous et le lien vers nosia.cloud sans laisser son adresse e-mail.
- Le jour du lancement, « relais vers l’application » : l’application remplacera le teaser sur nosia.cloud et proposera les inscriptions. Raison : l’application prend en charge les comptes et le choix d’hébergement ; le teaser prépare les visiteurs à cette étape.
- « Vos documents répondent » est la promesse centrale : une question, une réponse tirée des notes ou documents, puis le choix France ou Suisse. Raison : faire comprendre l’utilité de Nosia Cloud avant d’aborder l’hébergement.
- Piste « C — La nuit du 24 ». Raison : faire du 24.12 le point focal d’une affiche de lancement sur fond de ciel étoilé et de montagnes, avec la promesse produit juste en dessous.
- « Je valide » pour l’affiche, ses textes et l’étoile filante discrète proposée à l’arrivée. Raison : faire vivre le lancement en une seule scène dont l’accroche est « Vos documents prennent la parole. »
- « Oui, je valide » pour la page Jekyll FR/EN en ambiance nocturne, l’ajout via un fichier `.ics` sans collecte d’e-mail et le relais à la mise en ligne de l’application. Raison : garder un parcours simple, utilisable au clavier et sans JavaScript, jusqu’à l’ouverture.
