// Données communes du site : identité, éditeur, pages éditoriales.
export const SITE = {
  nom: 'Cap Désamiantage',
  url: 'https://capdesamiantage.fr',
  editeur: 'France Acquisition',
  contact: 'quartzsolutions@gmail.com',
  description:
    'Cap Désamiantage met en relation les propriétaires, agriculteurs, entreprises et copropriétés avec nos pros du désamiantage, tous certifiés amiante sous-section 3.',
}

// Pages éditoriales, dans l'ordre du pied de page. `titreCourt` sert aux liens et au fil d'Ariane.
export const PAGES_GUIDE = [
  { chemin: '/prix-desamiantage', titreCourt: 'Prix du désamiantage' },
  { chemin: '/prix-remplacement-toiture-amiante', titreCourt: 'Changer une toiture en amiante : prix' },
  { chemin: '/aides-desamiantage', titreCourt: 'Aides au désamiantage' },
  { chemin: '/desamiantage-toiture-amiante', titreCourt: 'Désamiantage de toiture' },
  { chemin: '/amiante-maison', titreCourt: 'Amiante dans une maison' },
  { chemin: '/amiante-danger', titreCourt: 'Amiante : quand est-il dangereux ?' },
  { chemin: '/amiante-appartement', titreCourt: 'Amiante dans un appartement : où chercher, qui agit' },
  { chemin: '/desamiantage-maison', titreCourt: 'Désamiantage d’une maison : étapes et rôles' },
  { chemin: '/maison-phenix-amiante', titreCourt: 'Maison Phénix et amiante' },
  { chemin: '/desamiantage-definition', titreCourt: 'Désamiantage : définition et qui peut le faire' },
  { chemin: '/date-interdiction-amiante', titreCourt: 'Date d’interdiction de l’amiante' },
  { chemin: '/reglementation-amiante', titreCourt: 'Réglementation amiante : les textes selon votre situation' },
  { chemin: '/amiante-murs-platre-enduit', titreCourt: 'Amiante dans les murs et enduits' },
  { chemin: '/reconnaitre-toiture-amiante', titreCourt: 'Reconnaître une toiture en amiante' },
  { chemin: '/shingle-amiante', titreCourt: 'Shingle et amiante : bardeaux bitumineux' },
  { chemin: '/toiture-amiante-que-faire', titreCourt: 'Toiture en amiante : que faire ?' },
  { chemin: '/encapsulage-amiante-interdit', titreCourt: 'Encapsulage de l’amiante : est-ce interdit ?' },
  { chemin: '/bardage-amiante', titreCourt: 'Bardage en amiante : garder, recouvrir, retirer' },
  { chemin: '/plaque-fibrociment-amiante', titreCourt: 'Plaques en fibrociment amianté : garder, démonter, évacuer' },
  { chemin: '/nettoyage-toiture-amiante', titreCourt: 'Nettoyer ou démousser une toiture en amiante' },
  { chemin: '/vendre-maison-toiture-amiante', titreCourt: 'Vendre une maison avec un toit en amiante' },
  { chemin: '/diagnostic-amiante-obligatoire', titreCourt: 'Diagnostic amiante : quand est-il obligatoire ?' },
  { chemin: '/diagnostic-amiante-avant-travaux', titreCourt: 'Diagnostic amiante avant travaux' },
  { chemin: '/plan-de-retrait-amiante', titreCourt: 'Plan de retrait amiante' },
  { chemin: '/mesure-empoussierement-amiante', titreCourt: 'Mesure d’empoussièrement amiante' },
  { chemin: '/analyse-amiante', titreCourt: 'Analyse amiante : qui prélève, quel laboratoire' },
  { chemin: '/demolition-amiante', titreCourt: 'Démolition et amiante' },
  { chemin: '/certification-sous-section-3', titreCourt: 'Certification sous-section 3' },
  { chemin: '/sous-section-4-amiante', titreCourt: 'Sous-section 4 amiante' },
  { chemin: '/amiante-lie-friable', titreCourt: 'Amiante lié ou friable' },
  { chemin: '/mpca-amiante', titreCourt: 'MPCA et MCA : les sigles du rapport amiante' },
  { chemin: '/zpso-amiante', titreCourt: 'ZPSO amiante : définition et rôle dans le rapport' },
  { chemin: '/liste-a-b-c-amiante', titreCourt: 'Listes A, B et C de l’amiante' },
  { chemin: '/evaluation-periodique-amiante', titreCourt: 'Évaluation périodique amiante' },
  { chemin: '/validite-diagnostic-amiante', titreCourt: 'Validité du diagnostic amiante' },
  { chemin: '/dossier-technique-amiante', titreCourt: 'Dossier technique amiante (DTA)' },
  { chemin: '/dapp-amiante', titreCourt: 'DAPP amiante : dossier des parties privatives' },
  { chemin: '/retrait-dalles-sol-amiante', titreCourt: 'Dalles de sol en amiante' },
  { chemin: '/carrelage-colle-amiante', titreCourt: 'Carrelage, colle et lino amiantés' },
  { chemin: '/flocage-calorifugeage-amiante', titreCourt: 'Flocage et calorifugeage amiante' },
  { chemin: '/tuyau-conduit-amiante', titreCourt: 'Tuyau et conduit en amiante' },
  { chemin: '/amiante-location', titreCourt: 'Amiante en location' },
  { chemin: '/toiture-amiante-voisin', titreCourt: 'Toiture en amiante du voisin : recours' },
  { chemin: '/mastic-fenetre-amiante', titreCourt: 'Mastic de fenêtre amianté' },
  { chemin: '/bsda-amiante', titreCourt: 'BSDA amiante : le bordereau de suivi des déchets' },
  { chemin: '/dechets-amiante', titreCourt: 'Déchets d’amiante : filières et interdits' },
  { chemin: '/dechetterie-amiante', titreCourt: 'Déchetterie et amiante' },
  { chemin: '/transport-amiante', titreCourt: 'Transport de déchets d’amiante' },
] as const

export const absolu = (chemin: string) => SITE.url + chemin

export const ORGANISATION = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organisation`,
  name: SITE.nom,
  legalName: SITE.editeur,
  url: SITE.url,
  logo: `${SITE.url}/logo-512.png`,
  email: SITE.contact,
  areaServed: { '@type': 'Country', name: 'France' },
  description: SITE.description,
}

export const SITE_WEB = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#site`,
  name: SITE.nom,
  url: SITE.url,
  inLanguage: 'fr-FR',
  publisher: { '@id': ORGANISATION['@id'] },
}
