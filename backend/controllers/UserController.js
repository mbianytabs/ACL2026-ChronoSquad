
import argon2 from "argon2";
import createError from "http-errors";
import { User } from "../models/User.js";
import { UserRepository } from "../repositories/UserRepository.js";
import { readCredentials } from "./Credentials.js";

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

        const user = new User(null, username, passwordHash);

        try {
            // Création de l'utilisateur et de son agenda par défaut
            // dans une seule transaction.
            const createdUser = await users.createWithDefaultAgenda(user);

            res.set("Cache-Control", "no-store");
            return res.status(201).json(createdUser);

        } catch (error) {
            if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
                throw createError(409, "Ce nom d'utilisateur est déjà pris.");
            }

            throw error;
        }
    }


    static async updateHolidayZone(req, res) {
        const { zone } = req.body;

        const users = new UserRepository(req.app.locals.database);

        try {
            // Vérifier et appliquer la nouvelle zone
            req.user.setHolidayZone(zone);

            const updatedUser = await users.updateHolidayZone(
                req.user.id,
                zone
            );

            if (!updatedUser) {
                throw createError(404, "Utilisateur introuvable.");
            }

            res.set("Cache-Control", "no-store");
            return res.status(200).json(updatedUser);

        } catch (error) {
            if (error.message === "Zone géographique invalide.") {
                throw createError(400, error.message);
            }

            throw error;
        }
    }


    static getCurrentUser(req, res) {
        res.set("Cache-Control", "no-store");
        res.json(req.user);
    }
}
