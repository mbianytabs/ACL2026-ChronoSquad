
const API_URL = "https://calendrier.api.gouv.fr/jours-feries";

const CACHE_DURATION = 24 * 60 * 60 * 1000;

// Zones géographiques reconnues par l'API officielle.
const HOLIDAY_ZONES = [
    "metropole",
    "alsace-moselle",
    "guadeloupe",
    "guyane",
    "la-reunion",
    "martinique",
    "mayotte",
    "nouvelle-caledonie",
    "polynesie-francaise",
    "saint-barthelemy",
    "saint-martin",
    "saint-pierre-et-miquelon",
    "wallis-et-futuna"
];

// Correspondance entre les noms fournis par l'API et les noms à afficher.
const HOLIDAY_LABELS = {
    "1er janvier": "Nouvel An",
    "Lundi de Pâques": "Lundi de Pâques",
    "1er mai": "Fête du Travail",
    "8 mai": "Victoire de 1945",
    "Ascension": "Ascension",
    "Lundi de Pentecôte": "Lundi de Pentecôte",
    "14 juillet": "Fête nationale",
    "15 août": "Assomption",
    "1er novembre": "Toussaint",
    "11 novembre": "Armistice de 1918",
    "25 décembre": "Noël",
    "26 décembre": "Saint-Étienne"
};

// Cache en mémoire : une entrée par zone et par année.
const cache = new Map();

export class SpecialDaysService {

    /**
     * Récupère les jours fériés d'une zone pour une année.
     *
     * @param {string} zone Zone géographique
     * @param {number} year Année demandée
     * @returns {Promise<Array<{date: string, name: string}>>}
     */
    static async getHolidays(zone, year) {

        // Vérification de la zone géographique.
        if (!HOLIDAY_ZONES.includes(zone)) {
            throw new Error("Zone géographique invalide.");
        }

        // Vérification de l'année.
        if (!Number.isInteger(year) || year < 1900 || year > 2100) {
            throw new Error("Année invalide.");
        }

        const cacheKey = `${zone}-${year}`;
        const cached = cache.get(cacheKey);

        // Retourner les données si elles sont encore en cache.
        if (cached && Date.now() < cached.expiresAt) {
            return cached.data;
        }

        // Construction de l'URL officielle.
        const url = `${API_URL}/${zone}/${year}.json`;

        let response;

        try {
            response = await fetch(url, {
                headers: {
                    Accept: "application/json"
                },
                signal: AbortSignal.timeout(10000)
            });

        } catch (error) {
            throw new Error(
                "Impossible de contacter le service des jours fériés."
            );
        }

        if (!response.ok) {
            throw new Error(
                `Le service des jours fériés a répondu avec le statut ${response.status}.`
            );
        }

        let holidays;

        try {
            holidays = await response.json();

        } catch (error) {
            throw new Error(
                "La réponse du service des jours fériés est invalide."
            );
        }

        if (
            !holidays ||
            typeof holidays !== "object" ||
            Array.isArray(holidays)
        ) {
            throw new Error(
                "Le format des jours fériés reçu est invalide."
            );
        }

        // Transformation de l'objet reçu en tableau.
        const result = Object.entries(holidays)
            .map(([date, name]) => {

                if (
                    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
                    typeof name !== "string"
                ) {
                    throw new Error(
                        "Une date ou un nom de jour férié est invalide."
                    );
                }

                return {
                    date,
                    name: HOLIDAY_LABELS[name] ?? name
                };
            })
            .sort((a, b) => a.date.localeCompare(b.date));

        // Enregistrement dans le cache pendant 24 heures.
        cache.set(cacheKey, {
            data: result,
            expiresAt: Date.now() + CACHE_DURATION
        });

        return result;
    }
}
