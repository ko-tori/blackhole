import { Room, Client } from '@colyseus/core'
import { TPlayerOptions, Player } from '../entities/Player.js'
import { State } from '../entities/State.js'
import { writeState, getState } from '../db/index.js';
import { R, G } from '../core/constants'

export class StateHandlerRoom extends Room<State> {
	maxClients = 1000

	async onCreate(config: any) {
		const guildId = config.guildId;
		console.log('loading state...')
		const loadState = await getState(guildId)
		if (!loadState) {
			console.log('creating new room', guildId)
			this.state = State.newState(guildId)
		} else {
			console.log('loading room')
			this.state = new State({
				...loadState, players: loadState.players.map(p =>
					new Player({ ...p, sessionId: '' })
				)
			})
		}

		// Here's where we would add handlers for updating state
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		this.onMessage('spawn', (client, _data) => {
			this.state.spawn(client.sessionId, _data, this.clock.currentTime)
		})

		this.clock.start();
		this.setSimulationInterval((deltaTime) => this.update(deltaTime))
	}

	// eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
	onAuth(_client: any, _options: any, _req: any) {
		return true
	}

	onJoin(client: Client, options: TPlayerOptions) {
		this.state.joinPlayer(client.sessionId, { ...options })
	}

	onLeave(client: Client) {
		this.state.removePlayer(client.sessionId)
	}

	onDispose() {
		console.log('closing room', this.state.guildId)
		writeState(this.state);
	}

	update(dt: number) {
		const toRemove = new Set<string>();
		for (const [key, s] of this.state.spawns.entries()) {
			const d2 = s.x * s.x + s.y * s.y + s.z * s.z
			const d = d2 ** 0.5;
			if (d < R || s.vx * s.vx + s.vy * s.vy + s.vz * s.vz > 100) {
				this.state.mass += s.mass;
				toRemove.add(key);
				this.state.players.get(s.userId)?.addContribution(s.mass)
			} else {
				const fg = G / d2;
				s.vx -= fg * s.x / d * dt;
				s.vy -= fg * s.y / d * dt;
				s.vz -= fg * s.z / d * dt;
				s.x += s.vx * dt;
				s.y += s.vy * dt;
				s.z += s.vz * dt;
			}
		}
		toRemove.forEach(i => this.state.spawns.delete(i))

		this.state.m = String(this.state.mass)
		this.state.pm = String(this.state.projectileMass)
	}
}
