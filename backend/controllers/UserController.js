import argon2 from "argon2";
import createError from "http-errors";
import { User } from "../models/User.js";
import { UserRepository } from "../repositories/UserRepository.js";
import { readCredentials } from "./Credentials.js";
import { Agenda } from "../models/Agenda.js";
import { AgendaRepository } from "../repositories/AgendaRepository.js";

export class UserController {
    static async register(req, res) {
        const { username, password } = readCredentials(req.body, true);
        const db = req.app.locals.database;
        const users = new UserRepository(db);

        if (await users.findByUsername(username)) {
            throw createError(409, "Ce nom d'utilisateur est déjà pris.");
        }

        const passwordHash = await argon2.hash(password, {
            type: argon2.argon2id
        });

        let user = new User(null, username, passwordHash);

        try {
            // 1. Créer l'utilisateur
            user = await users.create(user);

            // 2. Créer son agenda personnel par défaut
            const agendas = new AgendaRepository(db);

            const defaultAgenda = new Agenda(
                null,
                "Mon agenda",
                user.id
            );

            await agendas.create(defaultAgenda);

        } catch (error) {
            if (await users.findByUsername(username)) {
                // Ne pas transformer une erreur de création
                // de l'agenda en erreur de nom déjà utilisé.
                if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
                    throw createError(409, "Ce nom d'utilisateur est déjà pris.");
                }
            }
            throw error;
        }

        // 3. Envoyer la réponse après les deux créations
        res.set("Cache-Control", "no-store");
        res.status(201).json(user);
    }

    static getCurrentUser(req, res) {
        res.json(req.user);
    }
}
