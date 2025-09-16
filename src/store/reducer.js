const initialState = {
	board: Array(9).fill(''),
	xIsNext: true,
	winner: null,
};

function calculateWinner(board) {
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
		if (board[a] && board[a] === board[b] && board[a] === board[c]) {
			return board[a];
		}
	}
	if (board.every((cell) => cell !== '')) return 'DRAW';
	return null;
}

export function ticTacToeReducer(state = initialState, action) {
	switch (action.type) {
		case 'MAKE_MOVE': {
			const i = action.payload;
			if (state.winner || state.board[i] !== '') return state;
			const next = state.xIsNext ? 'X' : 'O';
			const board = state.board.slice();
			board[i] = next;
			const winner = calculateWinner(board);
			return { ...state, board, xIsNext: !state.xIsNext, winner };
		}
		case 'RESET_GAME':
			return { board: Array(9).fill(''), xIsNext: true, winner: null };
		default:
			return state;
	}
}
