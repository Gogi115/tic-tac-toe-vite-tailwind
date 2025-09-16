import React from 'react';
import { connect } from 'react-redux';
import { newGame } from './store/gameReducer';
import Board from './components/Board';

class App extends React.Component {
	render() {
		const { winner, xIsNext, moveCount, onNewGame } = this.props;
		const status = winner
			? `Победил: ${winner}`
			: moveCount === 9
			? 'Ничья'
			: `Ход: ${xIsNext ? 'X' : 'O'}`;

		return (
			<div className="max-w-xl mx-auto p-4">
				<div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-5">
					<h1 className="text-2xl font-bold mb-2">Крестики-Нолики</h1>
					<div className="flex items-center justify-between mb-4">
						<div className="text-sm px-3 py-1 rounded-full bg-slate-700">
							{status}
						</div>
						<button
							onClick={onNewGame}
							className="px-3 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 transition"
						>
							Новая игра
						</button>
					</div>
					<Board />
					<p className="text-xs text-slate-400 mt-4"></p>
				</div>
			</div>
		);
	}
}

const mapState = (state) => ({
	winner: state.game.winner,
	xIsNext: state.game.xIsNext,
	moveCount: state.game.moveCount,
});
const mapDispatch = (dispatch) => ({
	onNewGame: () => dispatch(newGame()),
});
export default connect(mapState, mapDispatch)(App);
