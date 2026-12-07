
import createError from "http-errors";
import { SpecialDaysService } from "../services/SpecialDaysService.js";

function isValidDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

export class SpecialDaysController {

    static async getHolidays(req, res) {

        const { start, end } = req.query;

        // Vérification des paramètres.
        if (!isValidDate(start) || !isValidDate(end)) {
            throw createError(
                400,
                "Les dates de début et de fin doivent être au format YYYY-MM-DD."
            );
        }

        if (start > end) {
            throw createError(
                400,
                "La date de début doit être antérieure ou égale à la date de fin."
            );
        }

        // Récupération de la zone de l'utilisateur connecté.
        const zone = req.user.holidayZone;

        const startYear = Number(start.slice(0, 4));
        const endYear = Number(end.slice(0, 4));

        const holidays = [];

        try {
            // Récupération des jours fériés pour chaque année concernée.
            for (let year = startYear; year <= endYear; year++) {

                const yearlyHolidays =
                    await SpecialDaysService.getHolidays(zone, year);

                holidays.push(...yearlyHolidays);
            }

        } catch (error) {
            console.error(
                "Erreur lors de la récupération des jours fériés :",
                error.message
            );

            throw createError(
                503,
                "Impossible de récupérer les jours fériés pour le moment."
            );
        }

        // Conservation uniquement des dates comprises dans la période.
        const filteredHolidays = holidays.filter(holiday =>
            holiday.date >= start && holiday.date <= end
        );

        res.set("Cache-Control", "no-store");

        return res.status(200).json(filteredHolidays);
    }
}
