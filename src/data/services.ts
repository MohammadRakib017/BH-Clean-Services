import { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    iconName: 'Home',
    category: 'residential',
    popular: true,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Residential Cleaning',
      fr: 'Nettoyage Résidentiel'
    },
    shortDesc: {
      en: 'Professional home cleaning tailored to families and homeowners across Luxembourg.',
      fr: 'Nettoyage professionnel de maisons et appartements adapté aux familles et propriétaires au Luxembourg.'
    },
    fullDesc: {
      en: 'Our comprehensive residential cleaning service ensures your living space remains pristine, hygienic, and relaxing. We use eco-friendly products and modern micro-filtration vacuums safe for children and pets.',
      fr: 'Notre service complet de nettoyage résidentiel garantit un espace de vie impeccable, sain et reposant. Nous utilisons des produits écologiques et des aspirateurs modernes sans danger pour les enfants et les animaux.'
    },
    features: {
      en: ['Kitchen & bathroom deep sanitation', 'Dusting of all surfaces & furniture', 'Vacuuming & mopping of hard floors', 'Eco-friendly cleaning supplies included'],
      fr: ['Désinfection en profondeur cuisine & sdb', 'Dépoussiérage de toutes les surfaces', 'Aspiration & lavage de tous les sols', 'Produits écologiques inclus']
    }
  },
  {
    id: 'office',
    iconName: 'Building2',
    category: 'commercial',
    popular: true,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Office Cleaning',
      fr: 'Nettoyage de Bureaux'
    },
    shortDesc: {
      en: 'Maintain productive, spotless workplaces that leave a lasting impression on clients and staff.',
      fr: 'Maintenez des espaces de travail productifs et impeccables qui impressionnent clients et collaborateurs.'
    },
    fullDesc: {
      en: 'A clean workplace boosts employee productivity and morale. We offer flexible before or after-hours office cleaning tailored to corporations, law firms, and financial institutions in Luxembourg.',
      fr: 'Un bureau propre stimule la productivité et le bien-être. Nous proposons des interventions flexibles en dehors des heures de bureau adaptées aux entreprises et institutions au Luxembourg.'
    },
    features: {
      en: ['Workstation & desk sanitation', 'Meeting room & reception detailing', 'Waste management & recycling', 'Daily, weekly, or custom schedules'],
      fr: ['Désinfection des postes de travail', 'Nettoyage des salles de réunion & accueil', 'Gestion des poubelles & tri sélectif', 'Horaires quotidiens, hebdomadaires ou sur mesure']
    }
  },
  {
    id: 'commercial',
    iconName: 'Store',
    category: 'commercial',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Commercial Cleaning',
      fr: 'Nettoyage Commercial'
    },
    shortDesc: {
      en: 'Reliable cleaning solutions for retail stores, showrooms, medical facilities, and commercial properties.',
      fr: 'Solutions de nettoyage fiables pour commerces, showrooms, cabinets médicaux et locaux commerciaux.'
    },
    fullDesc: {
      en: 'Tailored commercial cleaning designed to meet strict hygiene standards. From retail boutiques in Luxembourg City to industrial showrooms, we deliver consistent excellence.',
      fr: 'Nettoyage commercial sur mesure répondant aux normes d’hygiène les plus strictes. Des boutiques de Luxembourg-Ville aux showrooms, nous assurons une qualité constante.'
    },
    features: {
      en: ['High-traffic floor care & polishing', 'Showroom glass & display cleaning', 'Restroom sanitation & restocking', 'Strict compliance with hygiene norms'],
      fr: ['Entretien des sols à fort passage', 'Nettoyage des vitrines et présentoirs', 'Désinfection et réapprovisionnement sanitaires', 'Respect strict des normes sanitaires']
    }
  },
  {
    id: 'window',
    iconName: 'Sparkles',
    category: 'specialized',
    popular: true,
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Window Cleaning',
      fr: 'Nettoyage de Vitres'
    },
    shortDesc: {
      en: 'Crystal-clear glass surfaces inside and outside for apartments, villas, and office buildings.',
      fr: 'Surfaces vitrées d’une clarté absolue, intérieur et extérieur, pour appartements, villas et bureaux.'
    },
    fullDesc: {
      en: 'Enjoy streak-free natural light with our expert window cleaning service. We handle standard windows, glass facades, skylights, and solar panels using purified water systems.',
      fr: 'Profitez d’une lumière naturelle optimale sans aucune trace. Nous traitons fenêtres classiques, façades vitrées, vérandas et panneaux solaires à l’eau déminéralisée.'
    },
    features: {
      en: ['Interior & exterior washing', 'Frame, sill & track cleaning', 'Streak-free purified water finish', 'Safe reach for high floor windows'],
      fr: ['Lavage intérieur & extérieur', 'Nettoyage des cadres et rebords', 'Finition impeccable sans traces', 'Équipement sécurisé en hauteur']
    }
  },
  {
    id: 'ironing',
    iconName: 'Shirt',
    category: 'residential',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Ironing Services',
      fr: 'Service de Repassage'
    },
    shortDesc: {
      en: 'Convenient laundry finishing and professional garment care delivered right to your home.',
      fr: 'Soin professionnel du linge et repassage méticuleux réalisé directement à votre domicile.'
    },
    fullDesc: {
      en: 'Save precious hours every week. Our trained staff handles delicate fabrics, business shirts, linens, and everyday apparel with extreme precision and care.',
      fr: 'Gagnez un temps précieux chaque semaine. Notre personnel qualifié prend soin de vos chemises, textiles délicats et draps avec une précision exemplaire.'
    },
    features: {
      en: ['Crisp business shirt pressing', 'Delicate fabric steam care', 'Folded or hung to your preference', 'Available standalone or add-on'],
      fr: ['Repassage impeccable des chemises', 'Soin vapeur des tissus délicats', 'Plié ou sur cintre selon vos souhaits', 'Disponible seul ou en option']
    }
  },
  {
    id: 'post_construction',
    iconName: 'HardHat',
    category: 'specialized',
    image: 'https://images.unsplash.com/photo-1504307651591-00dcc9958046?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Post-Construction Cleaning',
      fr: 'Nettoyage Après Travaux'
    },
    shortDesc: {
      en: 'Detailed fine-dust removal and deep cleaning after renovations and construction projects.',
      fr: 'Dépoussiérage minutieux et nettoyage en profondeur après rénovations ou chantiers.'
    },
    fullDesc: {
      en: 'Construction fine dust infiltrates every crack. Our heavy-duty post-renovation cleanup eliminates paint splatter, plaster residue, and microscopic dust so you can move in immediately.',
      fr: 'La poussière de chantier s’infiltre partout. Notre intervention spécialisée élimine traces de peinture, résidus de plâtre et poussières fines pour un aménagement immédiat.'
    },
    features: {
      en: ['Fine plaster & fine-dust extraction', 'Removal of protective films & stickers', 'Scrubbing of newly installed floors', 'Complete readiness inspection'],
      fr: ['Aspiration des poussières fines', 'Retrait des films protecteurs & étiquettes', 'Nettoyage intensif des nouveaux sols', 'Inspection finale avant remise des clés']
    }
  },
  {
    id: 'move_in_out',
    iconName: 'Truck',
    category: 'residential',
    popular: true,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Move-In / Move-Out Cleaning',
      fr: 'Nettoyage Entrée / Sortie'
    },
    shortDesc: {
      en: 'Comprehensive guarantee cleaning before moving into a new home or after relocation.',
      fr: 'Nettoyage complet garantissant la récupération de caution ou l’entrée sereine dans votre nouveau logement.'
    },
    fullDesc: {
      en: 'Ensure 100% deposit return from property managers. We clean inside cupboards, oven grease, descale bathrooms, and make the property look brand new.',
      fr: 'Assurez la restitution totale de votre garantie locative. Nous dégraissons fours, détartrons salles de bains et nettoyons l’intérieur des placards à la perfection.'
    },
    features: {
      en: ['Inside appliance deep cleaning (Oven/Fridge)', 'Interior cabinet & drawer wiping', 'Limescale & stubborn stain removal', 'Landlord inspection checklist compliant'],
      fr: ['Dégraissage four et réfrigérateur', 'Nettoyage intérieur placards & tiroirs', 'Détartrage complet de la robinetterie', 'Conforme aux exigences des états des lieux']
    }
  },
  {
    id: 'staircase',
    iconName: 'Layers',
    category: 'commercial',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Staircase & Common Area Cleaning',
      fr: 'Cages d’Escalier & Parties Communes'
    },
    shortDesc: {
      en: 'Professional routine maintenance of shared residential residences and apartment buildings.',
      fr: 'Entretien régulier et professionnel des résidences partagées et immeubles collectifs.'
    },
    fullDesc: {
      en: 'The entrance hall is the calling card of any residence. We partner with syndics and property managers across Luxembourg to keep corridors, elevators, and staircases spotless.',
      fr: 'Le hall d’entrée est la signature d’une résidence. Nous travaillons avec syndics et gestionnaires au Luxembourg pour maintenir couloirs, ascenseurs et escaliers impeccables.'
    },
    features: {
      en: ['Entrance glass door detailing', 'Elevator cabin sanitization', 'Stair sweeping, mopping & banister wiping', 'Mailbox area & parking entrance care'],
      fr: ['Nettoyage des portes vitrées d’entrée', 'Désinfection des cabines d’ascenseur', 'Lavage des marches & rampes d’escalier', 'Entretien zone boîtes aux lettres & abords']
    }
  },
  {
    id: 'high_pressure',
    iconName: 'Droplets',
    category: 'specialized',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'High-Pressure Cleaning',
      fr: 'Nettoyage Haute Pression'
    },
    shortDesc: {
      en: 'Driveways, terraces, patios, facades, and exterior surfaces restored to their original beauty.',
      fr: 'Allées, terrasses, patios et façades extérieures restaurés avec un équipement professionnel.'
    },
    fullDesc: {
      en: 'Weathering, moss, and pollution dull exterior stone and wood. Our industrial high-pressure washing removes years of grime from driveways, garden tiles, and building exterior walls.',
      fr: 'Les intempéries et la mousse ternissent vos terrasses. Notre nettoyage haute pression élimine durablement saleté, mousse et traces de pollution sur vos allées et façades.'
    },
    features: {
      en: ['Terrace stone & wooden deck un-mossing', 'Driveway oil & tire mark removal', 'Exterior wall gentle soft-washing', 'Protective anti-algae treatment options'],
      fr: ['Démoussage terrasses en pierre & bois', 'Élimination des taches d’huile en allée', 'Nettoyage doux des murs extérieurs', 'Traitement préventif anti-mousse disponible']
    }
  },
  {
    id: 'building_maintenance',
    iconName: 'Wrench',
    category: 'commercial',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    title: {
      en: 'Building Maintenance',
      fr: 'Entretien des Bâtiments'
    },
    shortDesc: {
      en: 'Routine handyman upkeep, light repairs, and preventative maintenance for properties.',
      fr: 'Services de petite maintenance, réparations légères et entretien préventif des bâtiments.'
    },
    fullDesc: {
      en: 'Beyond cleaning, we provide reliable building maintenance services. From bulb replacements and minor hardware adjustments to seasonal gutter clearing, we keep your property functional.',
      fr: 'Au-delà du nettoyage, nous assurons la maintenance courante : remplacement d’ampoules, ajustements de quincaillerie et nettoyage de gouttières pour préserver votre patrimoine.'
    },
    features: {
      en: ['Light handyman & repair services', 'Lighting bulb & fixture replacement', 'Seasonal gutter & drain checking', 'Rapid intervention for minor anomalies'],
      fr: ['Petits travaux de réparation & relamping', 'Remplacement d’éclairages & fixations', 'Vérification saisonnière des gouttières', 'Intervention rapide sur petites anomalies']
    }
  }
];
