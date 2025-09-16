import React from 'react';
import { connect } from 'react-redux';
// import { makeMove } from '../store/gameReducer'
import Square from './Square';

class Board extends React.Component {
	renderSquare(i) {
		const { squares, winningLine } = this.props;
		const highlight = winningLine.includes(i);
		return <Square key={i} index={i} value={squares[i]} highlight={highlight} />;
	}
	render() {
		return (
			<div className="grid grid-cols-3 gap-2 select-none">
				{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => this.renderSquare(i))}
			</div>
		);
	}
}

const mapState = (state) => ({
	squares: state.game.squares,
	winningLine: state.game.winningLine,
});
export default connect(mapState)(Board);
