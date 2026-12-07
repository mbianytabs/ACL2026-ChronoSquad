import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { app } from "../app.js";
import { SQLiteDatabase } from "../storage/SQLiteDatabase.js";
import { ICalendarService } from "../services/ICalendarService.js";

/**
 * Test d'intégration HTTP des récurrences : date de fin facultative,
 * occurrences générées selon la période, modification ou suppression
 * d'une seule occurrence ou de toute la série.
 */
let server;
let baseUrl;
let db;
let aliceCookie;
let bobCookie;

function request(path, { method = "GET", body, cookie = aliceCookie } = {}) {
    const headers = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (cookie) headers.Cookie = cookie;
    return fetch(baseUrl + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body)
    });
}

async function login(username) {
    const password = "PasswordRecurrence1!";
    const registration = await request("/api/users", { method: "POST", body: { username, password }, cookie: null });
    assert.equal(registration.status, 201);
    const response = await request("/api/auth/login", { method: "POST", body: { username, password }, cookie: null });
    assert.equal(response.status, 200);
    return { id: (await registration.json()).id, cookie: response.headers.get("set-cookie").split(";")[0] };
}

async function occurrences(id, start, end, cookie) {
    const query = new URLSearchParams();
    if (start) query.set("start", start);
    if (end) query.set("end", end);
    return request(`/api/evenements/${id}/occurrences?${query}`, { cookie });
}

const starts = data => data.occurrences.map(o => o.start);
const occ = (id, start) => `/api/evenements/${id}/occurrences/${encodeURIComponent(start)}`;

before(async () => {
    db = new SQLiteDatabase(":memory:");
    app.locals.database = db;
    server = createServer(app);
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;

    const alice = await login("alice_rec");
    const bob = await login("bob_rec");
    aliceCookie = alice.cookie;
    bobCookie = bob.cookie;
    db.run("INSERT INTO agenda (id, name, color, owner_id, created_at) VALUES ('r1', 'Perso', '#3b82f6', ?, '2026-01-01T00:00:00.000Z')",
        [alice.id]);
});

after(async () => {
    if (server?.listening) await new Promise(resolve => server.close(resolve));
    db?.close();
});

async function createSerie(body = {}) {
    const response = await request("/api/agendas/r1/evenements", {
        method: "POST",
        body: {
            title: "Sport",
            start: "2026-01-05T18:00:00.000Z",
            end: "2026-01-05T19:00:00.000Z",
            recurrenceFrequency: "weekly",
            ...body
        }
    });
    assert.equal(response.status, 201);
    return response.json();
}

test("une récurrence sans date de fin est générée selon la période consultée", async () => {
    const serie = await createSerie();
    assert.equal(serie.recurrenceEndDate, null);

    // Bien au-delà des 100 premières occurrences.
    let response = await occurrences(serie.id, "2030-01-01T00:00:00.000Z", "2030-01-15T00:00:00.000Z");
    assert.equal(response.status, 200);
    assert.deepEqual(starts(await response.json()), ["2030-01-07T18:00:00.000Z", "2030-01-14T18:00:00.000Z"]);

    // Une série infinie exige une période ; une période trop longue est refusée.
    assert.equal((await occurrences(serie.id)).status, 400);
    assert.equal((await occurrences(serie.id, "2026-01-01", "2040-01-01")).status, 400);
    assert.equal((await occurrences(serie.id, "2026-02-01", "2026-01-01")).status, 400);
    // Pas d'accès à la série d'un autre utilisateur.
    assert.equal((await occurrences(serie.id, "2026-01-01", "2026-02-01", bobCookie)).status, 404);
});

test("modifier ou supprimer une seule occurrence laisse le reste de la série intact", async () => {
    const serie = await createSerie({ recurrenceEndDate: "2026-01-26" });

    let response = await request(occ(serie.id, "2026-01-12T18:00:00.000Z"), {
        method: "PUT",
        body: { title: "Sport décalé", start: "2026-01-13T08:00:00.000Z", end: "2026-01-13T09:30:00.000Z", location: "Parc" }
    });
    assert.equal(response.status, 200);
    const modifiee = await response.json();
    assert.equal(modifiee.occurrenceStart, "2026-01-12T18:00:00.000Z");
    assert.equal(modifiee.modified, true);

    response = await request(occ(serie.id, "2026-01-19T18:00:00.000Z"), { method: "DELETE" });
    assert.equal(response.status, 204);

    const data = await (await occurrences(serie.id, "2026-01-01", "2026-02-01")).json();
    assert.deepEqual(starts(data), [
        "2026-01-05T18:00:00.000Z",
        "2026-01-13T08:00:00.000Z",
        "2026-01-26T18:00:00.000Z"
    ]);
    assert.equal(data.occurrences[1].title, "Sport décalé");
    assert.equal(data.occurrences[1].location, "Parc");
    assert.equal(data.occurrences[0].title, "Sport");

    // Sans période, une série finie renvoie toutes ses occurrences.
    assert.equal((await (await occurrences(serie.id)).json()).occurrences.length, 3);

    // L'occurrence déplacée apparaît dans la période de sa nouvelle date seulement.
    assert.deepEqual(starts(await (await occurrences(serie.id, "2026-01-13", "2026-01-14")).json()),
        ["2026-01-13T08:00:00.000Z"]);
    assert.deepEqual(starts(await (await occurrences(serie.id, "2026-01-12", "2026-01-13")).json()), []);

    // Rétablir l'occurrence supprimée.
    response = await request(occ(serie.id, "2026-01-19T18:00:00.000Z") + "/exception", { method: "DELETE" });
    assert.equal(response.status, 204);
    assert.equal((await (await occurrences(serie.id)).json()).occurrences.length, 4);

    // Recherche : l'occurrence modifiée est trouvée à sa nouvelle date, pas à l'ancienne.
    const search = async date => (await (await request(`/api/evenements/search?startDate=${date}&endDate=${date}`)).json())
        .map(e => e.id).includes(serie.id);
    assert.equal(await search("2026-01-13"), true);
    assert.equal(await search("2026-01-12"), false);
});

test("occurrences invalides et droits", async () => {
    const serie = await createSerie({ recurrenceEndDate: "2026-01-26" });
    const valide = { title: "X", start: "2026-01-12T10:00:00.000Z", end: "2026-01-12T11:00:00.000Z" };

    // Date qui n'est pas une occurrence, ou après la fin de la série.
    assert.equal((await request(occ(serie.id, "2026-01-13T18:00:00.000Z"), { method: "PUT", body: valide })).status, 404);
    assert.equal((await request(occ(serie.id, "2026-02-02T18:00:00.000Z"), { method: "DELETE" })).status, 404);
    assert.equal((await request(occ(serie.id, "pas-une-date"), { method: "DELETE" })).status, 404);
    // Une occurrence n'a pas sa propre récurrence ; ses dates sont validées.
    assert.equal((await request(occ(serie.id, "2026-01-12T18:00:00.000Z"), {
        method: "PUT", body: { ...valide, recurrenceFrequency: "daily" }
    })).status, 400);
    assert.equal((await request(occ(serie.id, "2026-01-12T18:00:00.000Z"), {
        method: "PUT", body: { ...valide, end: valide.start }
    })).status, 400);
    // Un autre utilisateur ne peut rien faire.
    assert.equal((await request(occ(serie.id, "2026-01-12T18:00:00.000Z"), { method: "DELETE", cookie: bobCookie })).status, 404);

    // Événement simple : pas d'occurrence individuelle.
    const simple = await (await request("/api/agendas/r1/evenements", {
        method: "POST", body: valide
    })).json();
    assert.equal((await request(occ(simple.id, valide.start), { method: "DELETE" })).status, 400);
});

test("modifier toute la série oublie les exceptions qui n'existent plus ; supprimer la série les supprime", async () => {
    const serie = await createSerie({ recurrenceEndDate: "2026-01-26" });
    await request(occ(serie.id, "2026-01-12T18:00:00.000Z"), { method: "DELETE" });
    await request(occ(serie.id, "2026-01-26T18:00:00.000Z"), { method: "DELETE" });

    // Raccourcir la série : l'exception du 26 n'a plus de sens.
    let response = await request(`/api/evenements/${serie.id}`, {
        method: "PUT",
        body: { title: "Sport (série)", start: serie.start, end: serie.end, recurrenceFrequency: "weekly", recurrenceEndDate: "2026-01-19" }
    });
    assert.equal(response.status, 200);
    let rows = db.all("SELECT occurrence_start FROM evenement_exception WHERE evenement_id = ?", [serie.id]);
    assert.deepEqual(rows.map(r => r.occurrence_start), ["2026-01-12T18:00:00.000Z"]);
    const data = await (await occurrences(serie.id)).json();
    assert.deepEqual(starts(data), ["2026-01-05T18:00:00.000Z", "2026-01-19T18:00:00.000Z"]);
    assert.equal(data.occurrences[0].title, "Sport (série)");

    // Rendre la date de fin facultative lors d'une modification.
    response = await request(`/api/evenements/${serie.id}`, {
        method: "PUT",
        body: { title: "Sport", start: serie.start, end: serie.end, recurrenceFrequency: "weekly", recurrenceEndDate: null }
    });
    assert.equal((await response.json()).recurrenceEndDate, null);

    assert.equal((await request(`/api/evenements/${serie.id}`, { method: "DELETE" })).status, 204);
    rows = db.all("SELECT * FROM evenement_exception WHERE evenement_id = ?", [serie.id]);
    assert.equal(rows.length, 0);
});

test("export et import iCalendar conservent les occurrences supprimées et modifiées", async () => {
    const serie = await createSerie({ title: "Cours", recurrenceEndDate: "2026-01-26" });
    await request(occ(serie.id, "2026-01-12T18:00:00.000Z"), { method: "DELETE" });
    await request(occ(serie.id, "2026-01-19T18:00:00.000Z"), {
        method: "PUT",
        body: { title: "Cours rattrapé", start: "2026-01-20T08:00:00.000Z", end: "2026-01-20T09:00:00.000Z" }
    });

    const ics = await (await request("/api/agendas/r1/export")).text();
    assert.match(ics, /EXDATE:20260112T180000Z/);
    assert.match(ics, /RECURRENCE-ID:20260119T180000Z/);

    const lu = await ICalendarService.lire(ics);
    const cours = lu.evenements.find(e => e.title === "Cours");
    assert.deepEqual(cours.exceptions.map(e => [e.occurrenceStart, e.cancelled]), [
        ["2026-01-12T18:00:00.000Z", true],
        ["2026-01-19T18:00:00.000Z", false]
    ]);

    const response = await request("/api/agendas/import", { method: "POST", body: { contenu: ics } });
    assert.equal(response.status, 201);
    const imported = (await response.json()).evenements.find(e => e.title === "Cours");
    const data = await (await occurrences(imported.id)).json();
    assert.deepEqual(starts(data), [
        "2026-01-05T18:00:00.000Z",
        "2026-01-20T08:00:00.000Z",
        "2026-01-26T18:00:00.000Z"
    ]);
    assert.equal(data.occurrences[1].title, "Cours rattrapé");
});
