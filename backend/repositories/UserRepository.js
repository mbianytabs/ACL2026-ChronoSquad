import { User } from "../models/User.js";
import { getDatabase } from "../storage/SQLiteDatabase.js";
import { Agenda } from "../models/Agenda.js";
import { AgendaRepository } from "./AgendaRepository.js";
function toUser(row) {
    return row ? new User(row.id, row.username, row.password_hash, row.created_at, row.holiday_zone ?? "metropole") : null;
}

export class UserRepository {

    constructor(db = getDatabase()) { this.db = db; }

    async findById(id) {
        return toUser(this.db.get("SELECT * FROM user WHERE id = ?", [id]));
    }

    async findByUsername(username) {
        return toUser(this.db.get("SELECT * FROM user WHERE username = ?", [username]));
    }

    async create(user) {
    const record = user.toRecord();

    const result = this.db.run(
        `INSERT INTO user (
            username,
            password_hash,
            created_at,
            holiday_zone
        ) VALUES (?, ?, ?, ?)`,
        [
            record.username,
            record.passwordHash,
            new Date(record.createdAt).toISOString(),
            record.holidayZone
        ]
    );

    return this.findById(Number(result.lastInsertRowid));
    }

    async createWithDefaultAgenda(user) {
    const record = user.toRecord();

    return this.db.transaction(() => {
        const result = this.db.run(
            `INSERT INTO user (
                username,
                password_hash,
                created_at,
                holiday_zone
            ) VALUES (?, ?, ?, ?)`,
            [
                record.username,
                record.passwordHash,
                new Date(record.createdAt).toISOString(),
                record.holidayZone
            ]
        );

        const createdUser = toUser(
            this.db.get(
                "SELECT * FROM user WHERE id = ?",
                [Number(result.lastInsertRowid)]
            )
        );

        const defaultAgenda = new Agenda(
            null,
            "Mon agenda",
            createdUser.id
        );

        const agendas = new AgendaRepository(this.db);
        agendas.insert(defaultAgenda);

        return createdUser;
    });
   }

    async updateHolidayZone(userId, zone) {
        const result = this.db.run(
            `UPDATE user
            SET holiday_zone = ?
            WHERE id = ?`,
            [zone, userId]
        );

        if (result.changes === 0) {
            return null;
        }

        return this.findById(userId);
    }

}
