import { Room, Client } from '@colyseus/core'
import { TPlayerOptions } from '../entities/Player.js'
import { State } from '../entities/State.js'
import { writeState, getState } from '../db/index.js';

const G = 100;

export class StateHandlerRoom extends Room<State> {
	maxClients = 1000

	async onCreate(config: any) {
		console.log(config)
		const channelId = config.channelId;
		console.log('loading state...')
		const loadState = await getState(channelId)
		console.log('load state result', loadState)
		if (!loadState) {
			console.log('creating new channel', channelId)
			this.state = State.newState(channelId)
		} else {
			console.log('loading channel', channelId)
			this.state = new State(loadState)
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
		this.state.createPlayer(client.sessionId, options)
	}

	onLeave(client: Client) {
		this.state.removePlayer(client.sessionId)
	}

	onDispose() {
		console.log('closing channel', this.state.channelId)
		writeState(this.state.serialize());
	}

	update(dt: number) {
		const toRemove = new Set<string>();
		const R = this.state.r;
		// const M = 1 // this.state.m;
		for (const [key, s] of this.state.spawns.entries()) {
			const d2 = s.x * s.x + s.y * s.y + s.z * s.z
			const d = d2 ** 0.5;
			if (d < R || s.vx * s.vx + s.vy * s.vy + s.vz * s.vz > 100) {
				this.state.m += s.m;
				toRemove.add(key);
			} else {
				const fg = G / d2;
				// const fg = G * M * s.m / d2;
				s.vx -= fg * s.x / d * dt;
				s.vy -= fg * s.y / d * dt;
				s.vz -= fg * s.z / d * dt;
				s.x += s.vx * dt;
				s.y += s.vy * dt;
				s.z += s.vz * dt;
			}
		}
		toRemove.forEach(i => this.state.spawns.delete(i))
	}
}
