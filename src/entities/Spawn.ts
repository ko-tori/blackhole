import { Schema, type } from '@colyseus/schema'

export type SpawnLocation = {
    x: number,
    y: number,
    z: number
}

export interface ISpawn {
    x: number
    y: number
    z: number
    vx: number
    vy: number
    vz: number
    m: number
}

export class Spawn extends Schema {
    @type('number') x: number;
    @type('number') y: number;
    @type('number') z: number;
    @type('number') vx: number;
    @type('number') vy: number;
    @type('number') vz: number;
    @type('number') m: number;

    constructor(attributes: ISpawn) {
        super()
        this.x = attributes.x
        this.y = attributes.y
        this.z = attributes.z
        this.vx = attributes.vx
        this.vy = attributes.vy
        this.vz = attributes.vz
        this.m = attributes.m
    }
}

export function generateSpawn({ x, y, z }: SpawnLocation, m: number): Spawn {
    return new Spawn({
        x, y, z,
        vx: (Math.random() - 0.5) / 4,
        vy: (Math.random() - 0.5) / 4,
        vz: 0,
        m
    })
}