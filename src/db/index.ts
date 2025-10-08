import { DataSource } from "typeorm"
import { createState, State } from "./entity/State.js"
import type { IState } from "../entities/State"

const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "test123",
    database: "blackhole",
    entities: [State],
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

const stateRepository = AppDataSource.getRepository(State);

export async function writeState(state: IState) {
    await stateRepository.save(createState(state))
}

export async function getState(channelId: string) {
    return await stateRepository.findOneBy({
        channelId
    })
}