# Corrections et améliorations, etanche.com

## 04/12/2026 : lien vers Tavro (logiciel utilisé par EQUATION) sur /entreprise

Campagne « liens Tavro » de décembre (lot C4, ligne V1-02). Texte ajouté seulement ; title, H1, menu, pied de page,
formulaires, numéros et liens des certifications inchangés. `src/components/Footer.tsx`, modifié par ailleurs et non
commité, n'est pas dans ce commit.
1. **/entreprise** (`src/pages/Entreprise.tsx`) : section « Des chantiers tracés, heure par heure » après « Nos Valeurs »
   (dont la carte « Proximité Client » dit « Du diagnostic au suivi post-travaux, un interlocuteur unique vous accompagne à
   chaque étape »), avant « Nos Clients », 131 mots, voix « nous ». Lien « un logiciel de pointage pour les chantiers du
   bâtiment » vers https://tavro.fr/logiciel-pointage-chantier, en nouvel onglet comme les autres liens externes de la page,
   sans nofollow. Un seul lien vers tavro.fr sur la page.
2. **Non fait, texte hors du dépôt** : les sections prévues pour les articles
   /blog/prix-de-l-etancheite-d-une-toiture-terrasse-en-2026-tarifs-solutions-et-conseils et
   /blog/signes-renovation-etancheite (lignes E-06 et V2-02). Leur texte est dans la table Supabase `blog_articles`
   (projet nvhjsaiczhjyjdoflykg), modifiable seulement par un éditeur connecté à l'admin du site (/admin) ; le code n'en
   garde qu'un repli, non servi. Rien n'a été écrit dans la base.
Ampleur : 1 page, 131 mots, 1 lien sortant. Retour arrière : git revert f359104.
Mise en ligne : poussé sur main le 04/12 à 15:02 (droits OK), aucun déploiement déclenché en 12 minutes (etag et
last-modified du 23/11 inchangés sur /entreprise). La production ne se construit plus depuis main : GitHub n'enregistre plus
de déploiement Vercel depuis le 02/06/2026, et le commit 9e55758 du 15/11 (réalisations prérendues) n'est pas en ligne non
plus (/realisations/groupe-la-glaciere sert « Chargement… »). À redéployer depuis le compte Vercel du client.
