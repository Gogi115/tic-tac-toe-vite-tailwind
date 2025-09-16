import React from 'react';
import { connect } from 'react-redux';
import { makeMove } from '../store/gameReducer';

class Square extends React.Component {
	handleClick = () => {
		const { index, value, winner, makeMove } = this.props;
		if (winner || value) return;
		makeMove(index);
	};
	render() {
		const { value, highlight } = this.props;
		return (
			<button
				onClick={this.handleClick}
				className={`w-24 h-24 flex items-center justify-center text-3xl font-bold rounded-xl border
          ${
				highlight
					? 'bg-green-700 border-green-500'
					: 'bg-slate-700 border-slate-600 hover:bg-slate-600 transition'
			}`}
			>
				{value || ''}
			</button>
		);
	}
}

const mapState = (state) => ({
	winner: state.game.winner,
});
const mapDispatch = (dispatch) => ({
	makeMove: (i) => dispatch(makeMove(i)),
});
export default connect(mapState, mapDispatch)(Square);
