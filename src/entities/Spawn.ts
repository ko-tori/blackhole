import { Schema, type } from '@colyseus/schema'

export type SpawnLocation = {
    x: number,
    y: number,
    z: number,
    userId: string
}

export interface ISpawn {
    x: number
    y: number
    z: number
    vx: number
    vy: number
    vz: number
    m: string
    userId: string
}

export class Spawn extends Schema {
    @type('number') x: number;
    @type('number') y: number;
    @type('number') z: number;
    @type('number') vx: number;
    @type('number') vy: number;
    @type('number') vz: number;
    @type('string') m: string;

    userId: string;

    mass: bigint;

    constructor(attributes: ISpawn) {
        super()
        this.x = attributes.x
        this.y = attributes.y
        this.z = attributes.z
        this.vx = attributes.vx
        this.vy = attributes.vy
        this.vz = attributes.vz
        this.m = attributes.m
        this.mass = BigInt(this.m)
        this.userId = attributes.userId
    }
}

export function generateSpawn({ x, y, z }: SpawnLocation, m: string, userId: string): Spawn {
    return new Spawn({
        x, y, z,
        vx: (Math.random() - 0.5) / 4,
        vy: (Math.random() - 0.5) / 4,
        vz: 0,
        m,
        userId
    })
}