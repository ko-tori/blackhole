import { Entity, Column, PrimaryColumn, OneToMany } from "typeorm"
import { DBPlayer } from './DBPlayer'

type IDBState = {
    guildId: string
    m: string
    pm: string
    upgrades: string[]
    players: DBPlayer[]
}

@Entity()
export class DBState {
    @PrimaryColumn('varchar')
    guildId!: string

    @Column('text')
    m!: string;

    @Column('text')
    pm!: string;

    @Column("simple-array")
    upgrades!: string[]

    @OneToMany(() => DBPlayer, (player) => player.state)
    players!: DBPlayer[]
}

export function createState(state: IDBState) {
    const s = new DBState()
    s.guildId = state.guildId
    s.m = state.m
    s.pm = state.pm
    s.upgrades = state.upgrades
    s.players = state.players

    return s
}