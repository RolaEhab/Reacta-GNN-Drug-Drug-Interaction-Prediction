const graphElements = [
  {
    "data": {
      "id": "n1",
      "label": "Ascorbic Acid",
      "type": "Drug"
    }
  },
  {
    "data": {
      "id": "n2",
      "label": "Humans and other mammals",
      "type": "Organism"
    }
  },
  {
    "data": {
      "id": "n3",
      "label": "Thioredoxin reductase 1, cytoplasmic",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "n4",
      "label": "G01AD03",
      "type": "ATC"
    }
  },
  {
    "data": {
      "id": "n5",
      "label": "Mephedrone",
      "type": "Drug"
    }
  },
  {
    "data": {
      "id": "n6",
      "label": "Aromatic L-Aminoacid Decarboxylase Deficiency",
      "type": "Pathway"
    }
  },
  {
    "data": {
      "id": "n7",
      "label": "gynecological antiinfectives and antiseptics",
      "type": "Category"
    }
  },
  {
    "data": {
      "id": "n8",
      "label": "Phytanoyl-CoA dioxygenase, peroxisomal",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "n9",
      "label": "Solute carrier family 23 member 2",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "n10",
      "label": "L-Glutamine",
      "type": "Drug"
    }
  },
  {
    "data": {
      "id": "n11",
      "label": "Kynurenine--oxoglutarate transaminase 1",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "n12",
      "label": "A16AA03",
      "type": "ATC"
    }
  },
  {
    "data": {
      "id": "n13",
      "label": "Lactulose",
      "type": "Drug"
    }
  },
  {
    "data": {
      "id": "n14",
      "label": "Sialuria or French Type Sialuria",
      "type": "Pathway"
    }
  },
  {
    "data": {
      "id": "n15",
      "label": "amino acids and derivatives",
      "type": "Category"
    }
  },
  {
    "data": {
      "id": "n16",
      "label": "CTP synthase 1",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "n17",
      "label": "Sodium-coupled neutral amino acid transporter 3",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "n18",
      "label": "Methionine",
      "type": "Drug"
    }
  },
  {
    "data": {
      "id": "n19",
      "label": "Methylenetetrahydrofolate reductase (NADPH)",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "n20",
      "label": "V03AB26",
      "type": "ATC"
    }
  },
  {
    "data": {
      "id": "n21",
      "label": "Levodopa",
      "type": "Drug"
    }
  },
  {
    "data": {
      "id": "n22",
      "label": "Spermidine and Spermine Biosynthesis",
      "type": "Pathway"
    }
  },
  {
    "data": {
      "id": "n23",
      "label": "amino acids, peptides, and proteins",
      "type": "Category"
    }
  },
  {
    "data": {
      "id": "n24",
      "label": "Methionine synthase",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "n25",
      "label": "Monocarboxylate transporter 10",
      "type": "Protein"
    }
  },
  {
    "data": {
      "id": "e1",
      "source": "n1",
      "target": "n2",
      "label": "AFFECTS_ORGANISM"
    }
  },
  {
    "data": {
      "id": "e2",
      "source": "n1",
      "target": "n3",
      "label": "ENZYME_INTERACTION"
    }
  },
  {
    "data": {
      "id": "e3",
      "source": "n1",
      "target": "n4",
      "label": "HAS_ATC"
    }
  },
  {
    "data": {
      "id": "e4",
      "source": "n1",
      "target": "n5",
      "label": "INTERACTS_WITH"
    }
  },
  {
    "data": {
      "id": "e5",
      "source": "n1",
      "target": "n6",
      "label": "INVOLVED_IN"
    }
  },
  {
    "data": {
      "id": "e6",
      "source": "n1",
      "target": "n7",
      "label": "IN_CATEGORY"
    }
  },
  {
    "data": {
      "id": "e7",
      "source": "n1",
      "target": "n8",
      "label": "TARGETS"
    }
  },
  {
    "data": {
      "id": "e8",
      "source": "n1",
      "target": "n9",
      "label": "TRANSPORTER_INTERACTION"
    }
  },
  {
    "data": {
      "id": "e9",
      "source": "n10",
      "target": "n2",
      "label": "AFFECTS_ORGANISM"
    }
  },
  {
    "data": {
      "id": "e10",
      "source": "n10",
      "target": "n11",
      "label": "ENZYME_INTERACTION"
    }
  },
  {
    "data": {
      "id": "e11",
      "source": "n10",
      "target": "n12",
      "label": "HAS_ATC"
    }
  },
  {
    "data": {
      "id": "e12",
      "source": "n10",
      "target": "n13",
      "label": "INTERACTS_WITH"
    }
  },
  {
    "data": {
      "id": "e13",
      "source": "n10",
      "target": "n14",
      "label": "INVOLVED_IN"
    }
  },
  {
    "data": {
      "id": "e14",
      "source": "n10",
      "target": "n15",
      "label": "IN_CATEGORY"
    }
  },
  {
    "data": {
      "id": "e15",
      "source": "n10",
      "target": "n16",
      "label": "TARGETS"
    }
  },
  {
    "data": {
      "id": "e16",
      "source": "n10",
      "target": "n17",
      "label": "TRANSPORTER_INTERACTION"
    }
  },
  {
    "data": {
      "id": "e17",
      "source": "n18",
      "target": "n2",
      "label": "AFFECTS_ORGANISM"
    }
  },
  {
    "data": {
      "id": "e18",
      "source": "n18",
      "target": "n19",
      "label": "ENZYME_INTERACTION"
    }
  },
  {
    "data": {
      "id": "e19",
      "source": "n18",
      "target": "n20",
      "label": "HAS_ATC"
    }
  },
  {
    "data": {
      "id": "e20",
      "source": "n18",
      "target": "n21",
      "label": "INTERACTS_WITH"
    }
  },
  {
    "data": {
      "id": "e21",
      "source": "n18",
      "target": "n22",
      "label": "INVOLVED_IN"
    }
  },
  {
    "data": {
      "id": "e22",
      "source": "n18",
      "target": "n23",
      "label": "IN_CATEGORY"
    }
  },
  {
    "data": {
      "id": "e23",
      "source": "n18",
      "target": "n24",
      "label": "TARGETS"
    }
  },
  {
    "data": {
      "id": "e24",
      "source": "n18",
      "target": "n25",
      "label": "TRANSPORTER_INTERACTION"
    }
  }
];
