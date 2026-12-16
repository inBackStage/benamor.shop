// Central configuration — edit names, prices, contacts and links here.
export const site = {
  brand: "BEN AMOR",
  slogan: "إنت العب… والباقي علينا",
  subSlogan: "Joue. Recharge. Domine.",
  whatsappNumber: "21646358897",
  whatsappDisplay: "+216 46 358 897",
  facebookName: "Mootez Ben Amor",
  facebookUrl: "https://www.facebook.com/mootez.benamor.1",
  facebookHandle: "@mootez.benamor.1",
  email: "", // add an email if available
  hours: "Service 24/7",
  payments: ["D17 / DigiPost Bank", "Binance (Crypto)", "Flousi"],
};

export type Service = {
  id: string;
  title: string;
  tag: string;
  description: string;
  items: string[];
  price: string; // placeholder until real prices are set
  cta: string;
  icon: "coins" | "fire" | "phone" | "user";
  detailsHint: string;
};

export const services: Service[] = [
  {
    id: "efootball",
    title: "Recharge eFootball Coins",
    tag: "eFootball",
    description: "Rechargez vos coins eFootball rapidement, directement via WhatsApp.",
    items: ["Packs de coins", "Paiement local", "Livraison suivie"],
    price: "Prix sur demande",
    cta: "Commander",
    icon: "coins",
    detailsHint: "Pack souhaité, ID / compte de jeu…",
  },
  {
    id: "freefire",
    title: "Services Free Fire",
    tag: "Free Fire",
    description: "Diamants et services Free Fire avec un accompagnement personnalisé.",
    items: ["Diamants", "Top up", "Assistance"],
    price: "Prix sur demande",
    cta: "Commander",
    icon: "fire",
    detailsHint: "Quantité de diamants, ID joueur…",
  },
  {
    id: "mobile",
    title: "Recharge Mobile",
    tag: "Ooredoo · Orange · TT",
    description: "Recharge téléphonique pour Ooredoo, Orange et Tunisie Telecom.",
    items: ["Ooredoo", "Orange", "Tunisie Telecom"],
    price: "Montant au choix",
    cta: "Demander une recharge",
    icon: "phone",
    detailsHint: "Opérateur, numéro, montant…",
  },
  {
    id: "accounts",
    title: "Comptes & Services Gaming",
    tag: "Création · Vente · Top up",
    description: "Création, vente et top up de comptes gaming. Parlons de votre besoin.",
    items: ["Création", "Vente", "Top up"],
    price: "Sur devis",
    cta: "Demander un devis",
    icon: "user",
    detailsHint: "Jeu, type de compte, budget…",
  },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
