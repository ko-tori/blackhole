import { Schema, MapSchema, type, ArraySchema } from '@colyseus/schema'
import { TPlayerOptions, Player } from './Player.js'
import { generateSpawn, Spawn, SpawnLocation } from './Spawn.js'

const DEBOUNCE_TIME = 100;

export interface IState {
	channelId: string
	r: number
	m: number
	upgrades: string[]
}

export class State extends Schema {
	@type({ map: Player })
	players = new MapSchema<Player>()

	@type({ map: Spawn })
	spawns = new MapSchema<Spawn>();

	@type('number')
	public r: number;

	@type('number')
	public m: number;

	@type('string')
	public channelId: string

	@type(['string'])
	public upgrades: ArraySchema<string>

	static newState(channelId: string) {
		return new State({
			channelId,
			r: 100,
			m: 1,
			upgrades: []
		})
	}

	constructor(attributes: IState) {
		super()
		this.channelId = attributes.channelId
		this.m = Number(attributes.m);
		this.r = Number(attributes.r);
		this.upgrades = new ArraySchema(...attributes.upgrades);
	}

	private _getPlayer(sessionId: string): Player | undefined {
		return Array.from(this.players.values()).find((p) => p.sessionId === sessionId)
	}

	createPlayer(sessionId: string, playerOptions: TPlayerOptions) {
		const existingPlayer = Array.from(this.players.values()).find((p) => p.sessionId === sessionId)
		if (existingPlayer == null) {
			this.players.set(playerOptions.userId, new Player({ ...playerOptions, sessionId }))
		}
	}

	removePlayer(sessionId: string) {
		const player = Array.from(this.players.values()).find((p) => p.sessionId === sessionId)
		if (player != null) {
			this.players.delete(player.userId)
		}
	}

	spawn(sessionId: string, data: SpawnLocation, now: number) {
		const player = this._getPlayer(sessionId);
		if (player && player.lastClick + DEBOUNCE_TIME < now) {
			this.spawns.set(sessionId + now, generateSpawn(data, player.mass));
			player.lastClick = now;
		}
	}

	serialize(): IState {
		return {
			channelId: this.channelId,
			m: this.m,
			r: this.r,
			upgrades: this.upgrades.toArray()
		}
	}
}
