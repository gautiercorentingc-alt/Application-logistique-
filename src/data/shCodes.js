/**
 * Données des codes SH (Système Harmonisé)
 * Structure: Section > Chapitre > Position > Sous-position > Subdivision
 * Source: Nomenclature combinée (NC) de l'UE / Tarif douanier commun
 */

export const SH_TREE = [
  {
    id: "S-I",
    code: "I",
    type: "section",
    libelle: "Animaux vivants et produits du règne animal",
    children: [
      {
        id: "01",
        code: "01",
        type: "chapitre",
        libelle: "Animaux vivants",
        children: [
          {
            id: "0101",
            code: "0101",
            type: "position",
            libelle: "Chevaux, ânes, mulets et bardots, vivants",
            children: [
              {
                id: "010110",
                code: "0101 10",
                type: "sous-position",
                libelle: "Reproducteurs de race pure",
                children: [
                  {
                    id: "01011010",
                    code: "0101 10 10",
                    type: "subdivision",
                    libelle: "Destinés à des expositions ou concours",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                    notes: "Exemption sur présentation d'un certificat d'origine.",
                  },
                  {
                    id: "01011090",
                    code: "0101 10 90",
                    type: "subdivision",
                    libelle: "Autres",
                    droitTarif: "11,5%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "010190",
                code: "0101 90",
                type: "sous-position",
                libelle: "Autres",
                children: [
                  {
                    id: "01019010",
                    code: "0101 90 10",
                    type: "subdivision",
                    libelle: "Ânes",
                    droitTarif: "3,1%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "01019090",
                    code: "0101 90 90",
                    type: "subdivision",
                    libelle: "Autres (mulets et bardots)",
                    droitTarif: "3,1%",
                    uniteStat: "p/st",
                  },
                ],
              },
            ],
          },
          {
            id: "0102",
            code: "0102",
            type: "position",
            libelle: "Animaux vivants de l'espèce bovine",
            children: [
              {
                id: "010221",
                code: "0102 21",
                type: "sous-position",
                libelle: "Reproducteurs de race pure — Bovins domestiques",
                children: [
                  {
                    id: "01022110",
                    code: "0102 21 10",
                    type: "subdivision",
                    libelle: "Génisses (femelles bovines n'ayant pas encore vêlé)",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                    notes: "Soumis à quota tarifaire TRQ-2024-01.",
                  },
                  {
                    id: "01022130",
                    code: "0102 21 30",
                    type: "subdivision",
                    libelle: "Vaches",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "01022190",
                    code: "0102 21 90",
                    type: "subdivision",
                    libelle: "Autres",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "010229",
                code: "0102 29",
                type: "sous-position",
                libelle: "Autres bovins domestiques",
                children: [
                  {
                    id: "01022905",
                    code: "0102 29 05",
                    type: "subdivision",
                    libelle: "Moins de 80 kg",
                    droitTarif: "10,2% + 93,1 €/100 kg",
                    uniteStat: "p/st",
                  },
                  {
                    id: "01022910",
                    code: "0102 29 10",
                    type: "subdivision",
                    libelle: "De 80 kg à moins de 160 kg",
                    droitTarif: "10,2% + 93,1 €/100 kg",
                    uniteStat: "p/st",
                  },
                  {
                    id: "01022921",
                    code: "0102 29 21",
                    type: "subdivision",
                    libelle: "De 160 kg à moins de 300 kg — pour abattage",
                    droitTarif: "10,2% + 93,1 €/100 kg",
                    uniteStat: "p/st",
                  },
                ],
              },
            ],
          },
          {
            id: "0103",
            code: "0103",
            type: "position",
            libelle: "Animaux vivants de l'espèce porcine",
            children: [
              {
                id: "010310",
                code: "0103 10",
                type: "sous-position",
                libelle: "Reproducteurs de race pure",
                children: [
                  {
                    id: "01031000",
                    code: "0103 10 00",
                    type: "subdivision",
                    libelle: "Reproducteurs de race pure",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "010391",
                code: "0103 91",
                type: "sous-position",
                libelle: "Autres — moins de 50 kg",
                children: [
                  {
                    id: "01039110",
                    code: "0103 91 10",
                    type: "subdivision",
                    libelle: "Espèces domestiques",
                    droitTarif: "41,2 €/100 kg",
                    uniteStat: "p/st",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "02",
        code: "02",
        type: "chapitre",
        libelle: "Viandes et abats comestibles",
        children: [
          {
            id: "0201",
            code: "0201",
            type: "position",
            libelle: "Viandes des animaux de l'espèce bovine, fraîches ou réfrigérées",
            children: [
              {
                id: "020110",
                code: "0201 10",
                type: "sous-position",
                libelle: "Carcasses et demi-carcasses",
                children: [
                  {
                    id: "02011010",
                    code: "0201 10 10",
                    type: "subdivision",
                    libelle: "Races à viande spécifiques et leurs croisements",
                    droitTarif: "12% + 176,8 €/100 kg",
                    uniteStat: "100 kg/net",
                    notes: "Soumis à quota GATT. Taux réduit en cas d'AGR.",
                  },
                  {
                    id: "02011090",
                    code: "0201 10 90",
                    type: "subdivision",
                    libelle: "Autres",
                    droitTarif: "12% + 176,8 €/100 kg",
                    uniteStat: "100 kg/net",
                  },
                ],
              },
              {
                id: "020120",
                code: "0201 20",
                type: "sous-position",
                libelle: "Morceaux non désossés",
                children: [
                  {
                    id: "02012010",
                    code: "0201 20 10",
                    type: "subdivision",
                    libelle: "Races à viande spécifiques et leurs croisements — compensés",
                    droitTarif: "12% + 176,8 €/100 kg",
                    uniteStat: "100 kg/net",
                  },
                  {
                    id: "02012090",
                    code: "0201 20 90",
                    type: "subdivision",
                    libelle: "Autres",
                    droitTarif: "12% + 176,8 €/100 kg",
                    uniteStat: "100 kg/net",
                  },
                ],
              },
              {
                id: "020130",
                code: "0201 30",
                type: "sous-position",
                libelle: "Désossées",
                children: [
                  {
                    id: "02013010",
                    code: "0201 30 10",
                    type: "subdivision",
                    libelle: "Races à viande spécifiques — désossées",
                    droitTarif: "12% + 303,4 €/100 kg",
                    uniteStat: "100 kg/net",
                    notes: "Mesure de sauvegarde applicable jusqu'au 31/12/2024.",
                  },
                  {
                    id: "02013090",
                    code: "0201 30 90",
                    type: "subdivision",
                    libelle: "Autres désossées",
                    droitTarif: "12% + 303,4 €/100 kg",
                    uniteStat: "100 kg/net",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "04",
        code: "04",
        type: "chapitre",
        libelle: "Lait et produits de la laiterie ; œufs d'oiseaux ; miel naturel",
        children: [
          {
            id: "0401",
            code: "0401",
            type: "position",
            libelle: "Lait et crème de lait, non concentrés ni additionnés de sucre",
            children: [
              {
                id: "040110",
                code: "0401 10",
                type: "sous-position",
                libelle: "D'une teneur en matières grasses ≤ 1%",
                children: [
                  {
                    id: "04011010",
                    code: "0401 10 10",
                    type: "subdivision",
                    libelle: "En emballages immédiats d'un contenu ≤ 2 litres",
                    droitTarif: "13,8% + 23,6 €/100 kg",
                    uniteStat: "100 kg/net",
                  },
                  {
                    id: "04011090",
                    code: "0401 10 90",
                    type: "subdivision",
                    libelle: "Autres",
                    droitTarif: "13,8% + 23,6 €/100 kg",
                    uniteStat: "100 kg/net",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "S-VI",
    code: "VI",
    type: "section",
    libelle: "Produits des industries chimiques ou des industries connexes",
    children: [
      {
        id: "28",
        code: "28",
        type: "chapitre",
        libelle: "Produits chimiques inorganiques",
        children: [
          {
            id: "2801",
            code: "2801",
            type: "position",
            libelle: "Fluor, chlore, brome et iode",
            children: [
              {
                id: "280110",
                code: "2801 10",
                type: "sous-position",
                libelle: "Chlore",
                children: [
                  {
                    id: "28011000",
                    code: "2801 10 00",
                    type: "subdivision",
                    libelle: "Chlore",
                    droitTarif: "5,5%",
                    uniteStat: "100 kg/net",
                  },
                ],
              },
              {
                id: "280120",
                code: "2801 20",
                type: "sous-position",
                libelle: "Iode",
                children: [
                  {
                    id: "28012000",
                    code: "2801 20 00",
                    type: "subdivision",
                    libelle: "Iode",
                    droitTarif: "3,2%",
                    uniteStat: "100 kg/net",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "29",
        code: "29",
        type: "chapitre",
        libelle: "Produits chimiques organiques",
        children: [
          {
            id: "2901",
            code: "2901",
            type: "position",
            libelle: "Hydrocarbures acycliques",
            children: [
              {
                id: "290110",
                code: "2901 10",
                type: "sous-position",
                libelle: "Saturés",
                children: [
                  {
                    id: "29011000",
                    code: "2901 10 00",
                    type: "subdivision",
                    libelle: "Hydrocarbures acycliques saturés",
                    droitTarif: "0%",
                    uniteStat: "1000 kg",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "S-XI",
    code: "XI",
    type: "section",
    libelle: "Matières textiles et ouvrages en ces matières",
    children: [
      {
        id: "50",
        code: "50",
        type: "chapitre",
        libelle: "Soie",
        children: [
          {
            id: "5001",
            code: "5001",
            type: "position",
            libelle: "Cocons de vers à soie propres au dévidage",
            children: [
              {
                id: "500100",
                code: "5001 00",
                type: "sous-position",
                libelle: "Cocons de vers à soie propres au dévidage",
                children: [
                  {
                    id: "50010000",
                    code: "5001 00 00",
                    type: "subdivision",
                    libelle: "Cocons de vers à soie propres au dévidage",
                    droitTarif: "0%",
                    uniteStat: "100 kg/net",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "61",
        code: "61",
        type: "chapitre",
        libelle: "Vêtements et accessoires du vêtement, en bonneterie",
        children: [
          {
            id: "6101",
            code: "6101",
            type: "position",
            libelle: "Manteaux, cabans, capes, anoraks, blousons et articles similaires, en bonneterie, pour hommes ou garçonnets",
            children: [
              {
                id: "610120",
                code: "6101 20",
                type: "sous-position",
                libelle: "En coton",
                children: [
                  {
                    id: "61012010",
                    code: "6101 20 10",
                    type: "subdivision",
                    libelle: "Industriels",
                    droitTarif: "12%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "61012090",
                    code: "6101 20 90",
                    type: "subdivision",
                    libelle: "Autres",
                    droitTarif: "12%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "610130",
                code: "6101 30",
                type: "sous-position",
                libelle: "En fibres synthétiques ou artificielles",
                children: [
                  {
                    id: "61013010",
                    code: "6101 30 10",
                    type: "subdivision",
                    libelle: "Industriels",
                    droitTarif: "12%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "61013090",
                    code: "6101 30 90",
                    type: "subdivision",
                    libelle: "Autres",
                    droitTarif: "12%",
                    uniteStat: "p/st",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "S-XVI",
    code: "XVI",
    type: "section",
    libelle: "Machines et appareils, matériel électrique",
    children: [
      {
        id: "84",
        code: "84",
        type: "chapitre",
        libelle: "Réacteurs nucléaires, chaudières, machines, appareils et engins mécaniques",
        children: [
          {
            id: "8471",
            code: "8471",
            type: "position",
            libelle: "Machines automatiques de traitement de l'information et leurs unités",
            children: [
              {
                id: "847130",
                code: "8471 30",
                type: "sous-position",
                libelle: "Machines portatives de poids ≤ 10 kg",
                children: [
                  {
                    id: "84713000",
                    code: "8471 30 00",
                    type: "subdivision",
                    libelle: "Machines portatives de traitement automatique de l'information",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                    notes: "Accord sur les Technologies de l'Information (ATI) — franchise totale.",
                  },
                ],
              },
              {
                id: "847141",
                code: "8471 41",
                type: "sous-position",
                libelle: "Comprenant dans le même boîtier une UC et une unité d'entrée et de sortie",
                children: [
                  {
                    id: "84714100",
                    code: "8471 41 00",
                    type: "subdivision",
                    libelle: "Autres machines automatiques — avec UC, entrée et sortie",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "847149",
                code: "8471 49",
                type: "sous-position",
                libelle: "Autres unités de traitement",
                children: [
                  {
                    id: "84714910",
                    code: "8471 49 10",
                    type: "subdivision",
                    libelle: "Machines de traitement de l'information — traitement de texte",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "84714990",
                    code: "8471 49 90",
                    type: "subdivision",
                    libelle: "Autres",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "847160",
                code: "8471 60",
                type: "sous-position",
                libelle: "Unités d'entrée ou de sortie",
                children: [
                  {
                    id: "84716010",
                    code: "8471 60 10",
                    type: "subdivision",
                    libelle: "Claviers",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "84716020",
                    code: "8471 60 20",
                    type: "subdivision",
                    libelle: "Unités incluant dans le même boîtier une unité de mémoire",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "84716090",
                    code: "8471 60 90",
                    type: "subdivision",
                    libelle: "Autres (écrans, souris, etc.)",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                  },
                ],
              },
            ],
          },
          {
            id: "8473",
            code: "8473",
            type: "position",
            libelle: "Parties et accessoires reconnaissables comme étant exclusivement destinés aux machines du n° 8469 à 8472",
            children: [
              {
                id: "847330",
                code: "8473 30",
                type: "sous-position",
                libelle: "Parties et accessoires des machines du n° 8471",
                children: [
                  {
                    id: "84733020",
                    code: "8473 30 20",
                    type: "subdivision",
                    libelle: "Destinés aux unités de disques",
                    droitTarif: "0%",
                    uniteStat: "100 kg/net",
                  },
                  {
                    id: "84733080",
                    code: "8473 30 80",
                    type: "subdivision",
                    libelle: "Autres parties et accessoires",
                    droitTarif: "0%",
                    uniteStat: "100 kg/net",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "85",
        code: "85",
        type: "chapitre",
        libelle: "Machines, appareils et matériels électriques",
        children: [
          {
            id: "8517",
            code: "8517",
            type: "position",
            libelle: "Appareils électriques pour la téléphonie ou la télégraphie",
            children: [
              {
                id: "851712",
                code: "8517 12",
                type: "sous-position",
                libelle: "Téléphones pour réseaux cellulaires",
                children: [
                  {
                    id: "85171200",
                    code: "8517 12 00",
                    type: "subdivision",
                    libelle: "Téléphones portables (smartphones inclus)",
                    droitTarif: "0%",
                    uniteStat: "p/st",
                    notes: "Couvert par l'ATI. Aucun droit perçu à l'importation dans l'UE.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "S-XVII",
    code: "XVII",
    type: "section",
    libelle: "Matériel de transport",
    children: [
      {
        id: "87",
        code: "87",
        type: "chapitre",
        libelle: "Voitures automobiles, tracteurs, cycles et autres véhicules terrestres",
        children: [
          {
            id: "8703",
            code: "8703",
            type: "position",
            libelle: "Voitures de tourisme et autres véhicules automobiles principalement conçus pour le transport de personnes",
            children: [
              {
                id: "870310",
                code: "8703 10",
                type: "sous-position",
                libelle: "Véhicules spécialement conçus pour se déplacer sur la neige",
                children: [
                  {
                    id: "87031010",
                    code: "8703 10 11",
                    type: "subdivision",
                    libelle: "Véhicules à neige mus par moteur",
                    droitTarif: "6,5%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "870321",
                code: "8703 21",
                type: "sous-position",
                libelle: "À moteur à piston à allumage par étincelles — cylindrée ≤ 1000 cm³",
                children: [
                  {
                    id: "87032110",
                    code: "8703 21 10",
                    type: "subdivision",
                    libelle: "Neuves (cylindrée ≤ 1000 cm³)",
                    droitTarif: "6,5%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "87032190",
                    code: "8703 21 90",
                    type: "subdivision",
                    libelle: "Usagées",
                    droitTarif: "6,5%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "870322",
                code: "8703 22",
                type: "sous-position",
                libelle: "À moteur à piston — cylindrée > 1000 cm³ mais ≤ 1500 cm³",
                children: [
                  {
                    id: "87032210",
                    code: "8703 22 10",
                    type: "subdivision",
                    libelle: "Neuves",
                    droitTarif: "6,5%",
                    uniteStat: "p/st",
                  },
                  {
                    id: "87032290",
                    code: "8703 22 90",
                    type: "subdivision",
                    libelle: "Usagées",
                    droitTarif: "6,5%",
                    uniteStat: "p/st",
                  },
                ],
              },
              {
                id: "870380",
                code: "8703 80",
                type: "sous-position",
                libelle: "Autres véhicules (électriques purs)",
                children: [
                  {
                    id: "87038010",
                    code: "8703 80 10",
                    type: "subdivision",
                    libelle: "Véhicules électriques neufs",
                    droitTarif: "10%",
                    uniteStat: "p/st",
                    notes: "Taux majoré suite aux mesures compensatoires UE (2024). Voir règlement d'exécution.",
                  },
                  {
                    id: "87038090",
                    code: "8703 80 90",
                    type: "subdivision",
                    libelle: "Autres véhicules électriques",
                    droitTarif: "10%",
                    uniteStat: "p/st",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const TYPE_CONFIG = {
  section: {
    label: "Section",
    color: "#1e3a5f",
    bgColor: "#e8f0fb",
    borderColor: "#3b82f6",
    icon: "◈",
  },
  chapitre: {
    label: "Chapitre",
    color: "#1e4d2b",
    bgColor: "#e8f5ee",
    borderColor: "#22c55e",
    icon: "◆",
  },
  position: {
    label: "Position",
    color: "#4a1e5f",
    bgColor: "#f3e8ff",
    borderColor: "#a855f7",
    icon: "◇",
  },
  "sous-position": {
    label: "Sous-position",
    color: "#7c3d12",
    bgColor: "#fff7ed",
    borderColor: "#f97316",
    icon: "○",
  },
  subdivision: {
    label: "Subdivision",
    color: "#1e3a5f",
    bgColor: "#f0fdf4",
    borderColor: "#10b981",
    icon: "·",
  },
};

export function searchCodes(tree, query) {
  const q = query.toLowerCase();
  const results = [];

  function walk(node) {
    const match =
      node.code.toLowerCase().replace(/\s/g, "").includes(q.replace(/\s/g, "")) ||
      node.libelle.toLowerCase().includes(q);
    if (match) results.push(node);
    if (node.children) node.children.forEach(walk);
  }

  tree.forEach(walk);
  return results;
}

export function getAncestors(tree, targetId) {
  const path = [];

  function walk(node, ancestors) {
    if (node.id === targetId) {
      path.push(...ancestors, node);
      return true;
    }
    if (node.children) {
      for (const child of node.children) {
        if (walk(child, [...ancestors, node])) return true;
      }
    }
    return false;
  }

  tree.forEach((root) => walk(root, []));
  return path;
}
