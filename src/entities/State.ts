import { Schema, MapSchema, type, ArraySchema } from '@colyseus/schema'
import { TPlayerOptions, Player } from './Player.js'
import { generateSpawn, Spawn, SpawnLocation } from './Spawn.js'

const DEBOUNCE_TIME = 100;

export interface IState {
	guildId: string
	m: string
	pm: string
	upgrades: string[]
	players: Player[]
}

export class State extends Schema {
	@type({ map: Player })
	players = new MapSchema<Player>()

	@type({ map: Spawn })
	spawns = new MapSchema<Spawn>();

	@type('string')
	public m: string;

	@type('string')
	public pm: string;

	@type('string')
	public guildId: string

	@type(['string'])
	public upgrades: ArraySchema<string>

	mass: bigint;
	projectileMass: bigint;

	static newState(guildId: string) {
		return new State({
			guildId,
			m: '1',
			pm: '1',
			upgrades: [],
			players: []
		})
	}

	constructor(attributes: IState) {
		super()
		this.guildId = attributes.guildId
		this.m = attributes.m
		this.pm = attributes.pm
		this.mass = BigInt(this.m)
		this.projectileMass = BigInt(this.pm)
		this.upgrades = new ArraySchema(...attributes.upgrades)
		for (const player of attributes.players) {
			this.players.set(player.userId, player)
		}
	}

	private _getPlayer(sessionId: string): Player | undefined {
		return Array.from(this.players.values()).find((p) => p.sessionId === sessionId)
	}

	joinPlayer(sessionId: string, playerOptions: TPlayerOptions) {
		const alreadyJoinedPlayer = Array.from(this.players.values()).find((p) => p.sessionId === sessionId)
		if (!alreadyJoinedPlayer) {
			const savedPlayerData = Array.from(this.players.values()).find((p) => p.userId === playerOptions.userId);
			if (savedPlayerData) {
				console.log('Returning player:', playerOptions.name, 'id:', playerOptions.userId);
				savedPlayerData.sessionId = sessionId;
			} else {
				console.log('New player:', playerOptions.name, 'id:', playerOptions.userId);
				this.players.set(playerOptions.userId, new Player({ ...playerOptions, sessionId }))
			}
		}
	}

	removePlayer(sessionId: string) {
		const player = Array.from(this.players.values()).find((p) => p.sessionId === sessionId)
		if (player != null) {
			player.sessionId = '';
		}
	}

	spawn(sessionId: string, data: SpawnLocation, now: number) {
		const player = this._getPlayer(sessionId);
		if (player && player.lastClick + DEBOUNCE_TIME < now) {
			this.spawns.set(sessionId + now, generateSpawn(data, this.pm, player.userId));
			player.lastClick = now;
		}
	}
}
