import argon2 from "argon2";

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

export class User{
    #id;
    #username;
    #passwordHash;
    #createdAt;
    #holidayZone;
    constructor(id, name, pwd,createdAt = new Date(), holidayZone = "metropole"){
         if ((id !== null && (!Number.isSafeInteger(id) || id < 1)) || !name || !pwd) {
            throw new Error("id doit être un entier positif ou null avant création ; username et passwordHash sont obligatoires");
        }
        this.#id = id;
        this.#username = name;
        this.#passwordHash = pwd;
        this.#createdAt = new Date (createdAt);
        this.setHolidayZone(holidayZone);
    }

     get id() {
        return this.#id;
    }

    get username() {
        return this.#username;
    }
    get createdAt() { return new Date(this.#createdAt); }
    async verifyPassword(plain) {
        return argon2.verify(this.#passwordHash,plain);
    }

    get holidayZone() {
        return this.#holidayZone;
    }

    setHolidayZone(zone) {
        if (!HOLIDAY_ZONES.includes(zone)) {
            throw new Error("Zone géographique invalide.");
        }

        this.#holidayZone = zone;
    }

    toRecord(){
        return {
            id: this.#id,
            username: this.#username,
            passwordHash: this.#passwordHash,
            createdAt: this.#createdAt,
            holidayZone: this.#holidayZone,
        };
    }
    toJSON() {
        return {
            id: this.#id,
            username: this.#username,
            createdAt: this.#createdAt,
            holidayZone: this.#holidayZone,
        };
    }

    

}
