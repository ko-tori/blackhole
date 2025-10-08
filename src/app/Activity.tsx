import { usePlayers } from '../hooks/usePlayers'
import { Player } from '../components/Player'
import { Game } from '../components/Game'

export const Activity = () => {
	const players = usePlayers()
	return (
		<div>
			<Game />
			<div className="voice__channel__container">
				{players.map((p) => (
					<Player key={p.userId} {...p} />
				))}
			</div>
		</div >

	)
}
