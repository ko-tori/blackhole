import { Schema, type } from '@colyseus/schema'

export type TPlayerOptions = Pick<Player, 'sessionId' | 'userId' | 'name' | 'avatarUri' | 'contribution' | 'clicks' | 'id'>

export class Player extends Schema {
	id: number;

	@type('string')
	public sessionId: string

	@type('string')
	public userId: string

	@type('string')
	public avatarUri: string

	@type('string')
	public name: string

	@type('string')
	public contribution: string = '0'

	contributionNumber: bigint = 0n;

	@type('number')
	public clicks: number = 0;

	lastClick: number = 0;

	constructor({ id, name, userId, avatarUri, sessionId, contribution, clicks }: TPlayerOptions) {
		super()
		this.id = id
		this.userId = userId
		this.avatarUri = avatarUri
		this.name = name
		this.sessionId = sessionId
		this.contribution = contribution || '0'
		this.clicks = Number(clicks) || 0
		this.contributionNumber = BigInt(this.contribution)
	}

	addContribution(n: bigint) {
		this.contributionNumber += n
		this.contribution = String(this.contributionNumber)
		this.clicks++
	}
}