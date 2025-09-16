const NEW_GAME = 'NEW_GAME';
const MAKE_MOVE = 'MAKE_MOVE';

const initialState = {
	squares: Array(9).fill(null),
	xIsNext: true,
	winner: null,
	winningLine: [],
	moveCount: 0,
};

export const gameReducer = (state = initialState, action) => {
	switch (action.type) {
		case NEW_GAME:
			return { ...initialState };
		case MAKE_MOVE: {
			const { index } = action.payload;
			if (state.winner || state.squares[index]) return state;
			const squares = state.squares.slice();
			squares[index] = state.xIsNext ? 'X' : 'O';
			const moveCount = state.moveCount + 1;
			const { winner, winningLine } = calculateWinner(squares);
			return {
				...state,
				squares,
				xIsNext: !state.xIsNext,
				winner,
				winningLine,
				moveCount,
			};
		}
		default:
			return state;
	}
};

// actions
export const newGame = () => ({ type: NEW_GAME });
export const makeMove = (index) => ({ type: MAKE_MOVE, payload: { index } });

// helpers
function calculateWinner(sq) {
	const lines = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];
	for (const [a, b, c] of lines) {
		if (sq[a] && sq[a] === sq[b] && sq[a] === sq[c]) {
			return { winner: sq[a], winningLine: [a, b, c] };
		}
	}
	return { winner: null, winningLine: [] };
}
