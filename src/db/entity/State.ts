import { Entity, Column, PrimaryColumn } from "typeorm"
import type { IState } from "../../entities/State";

@Entity()
export class State implements IState {
    @PrimaryColumn('varchar')
    channelId!: string

    @Column('bigint')
    r!: number;

    @Column('bigint')
    m!: number;

    @Column("simple-array")
    upgrades!: string[]
}

export function createState(state: IState) {
    const s = new State();
    s.channelId = state.channelId;
    s.r = state.r;
    s.m = state.m;
    s.upgrades = state.upgrades;

    return s;
}