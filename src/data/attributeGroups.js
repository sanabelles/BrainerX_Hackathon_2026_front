// Attribute groups are extra classification dimensions used to tag & filter products,
// beyond the base "category" (Face Care, Body Care...). Admins with the "categories"
// permission (e.g. the stock manager role, in addition to the general admin) can add
// whole new groups here — like "Skin type" or "Age group" — and manage their values.
// Each group has a set of selectable values that can then be attached to products.
export const attributeGroups = [
  {
    id: 'skin-type',
    nameFr: 'Type de peau',
    nameEn: 'Skin type',
    values: [
      { id: 'toutes-peaux', nameFr: 'Toutes peaux', nameEn: 'All skin types' },
      { id: 'peau-seche', nameFr: 'Peau sèche', nameEn: 'Dry skin' },
      { id: 'peau-grasse', nameFr: 'Peau grasse', nameEn: 'Oily skin' },
      { id: 'peau-sensible', nameFr: 'Peau sensible', nameEn: 'Sensitive skin' },
      { id: 'peau-terne', nameFr: 'Peau terne', nameEn: 'Dull skin' },
    ],
  },
  {
    id: 'age-group',
    nameFr: "Tranche d'âge",
    nameEn: 'Age group',
    values: [
      { id: 'bebe', nameFr: 'Bébé (0-3 ans)', nameEn: 'Baby (0-3y)' },
      { id: 'enfant', nameFr: 'Enfant (4-12 ans)', nameEn: 'Child (4-12y)' },
      { id: 'ado', nameFr: 'Ado (13-19 ans)', nameEn: 'Teen (13-19y)' },
      { id: 'adulte', nameFr: 'Adulte (20-45 ans)', nameEn: 'Adult (20-45y)' },
      { id: 'mature', nameFr: 'Peau mature (45+ ans)', nameEn: 'Mature (45y+)' },
    ],
  },
];
