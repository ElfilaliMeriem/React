export const reclamations = [
    {
        code: 1,
        sujet: "Problème de connexion",
        description: "Impossible d'accéder à la plateforme",
        service: "Informatique",
        statut: "En attente"
    },
    {
        code: 2,
        sujet: "Erreur de facture",
        description: "Le montant indiqué sur la facture est incorrect",
        service: "Comptabilité",
        statut: "En cours"
    },
    {
        code: 3,
        sujet: "Problème de compte",
        description: "Impossible de modifier les informations du compte",
        service: "Ressources Humaines",
        statut: "Traitée"
    },
    {
        code: 4,
        sujet: "Panne ordinateur",
        description: "L'ordinateur ne s'allume plus",
        service: "Informatique",
        statut: "En cours"
    }
];
export const services = ["Informatique", "Comptabilité", "Ressources Humaines"];
reclamations.findIndex(x=>x.code==1)