import { DataSource } from "typeorm"
import { createState, DBState } from "./entity/DBState.js"
import type { State } from "../entities/State.js"
import { createPlayer, DBPlayer } from "./entity/DBPlayer.js"

const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "test123",
    database: "blackhole",
    entities: [DBState, DBPlayer],
    synchronize: true,
    logging: false,
})

// to initialize the initial connection with the database, register all entities
// and "synchronize" database schema, call "initialize()" method of a newly created database
// once in your application bootstrap
try {
    await AppDataSource.initialize()
} catch (error) {
    console.log(error)
}

const stateRepository = AppDataSource.getRepository<DBState>(DBState);

export async function writeState(state: State) {
    const players = [...state.players.values()].map(player => createPlayer(player))
    for (const player of players) {
        await AppDataSource.manager.save(player)
    }
    await AppDataSource.manager.save(createState({ ...state, players, upgrades: state.upgrades.toArray() }))
}

export async function getState(guildId: string) {
    return await stateRepository.findOne({
        where: { guildId: guildId },
        relations: {
            players: true,
        },
    })
}