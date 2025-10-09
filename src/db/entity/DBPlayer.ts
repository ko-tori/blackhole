import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from "typeorm"
import { DBState } from "./DBState";
import type { Player } from "../../entities/Player";

@Entity()
export class DBPlayer {
    @PrimaryGeneratedColumn()
    id!: number

    @Column('text')
    userId!: string;

    @Column('text')
    avatarUri!: string

    @Column('text')
    name!: string

    @Column('text')
    contribution!: string

    @Column('bigint')
    clicks!: number

    @ManyToOne(() => DBState, (state) => state.players)
    state!: DBState
}

export function createPlayer(player: Player) {
    const p = new DBPlayer();
    p.id = player.id;
    p.userId = player.userId;
    p.avatarUri = player.avatarUri;
    p.name = player.name;
    p.contribution = player.contribution;
    p.clicks = player.clicks;

    return p;
}