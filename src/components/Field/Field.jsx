import FieldLayout from './FieldLayout.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { makeMove } from '../../store/actions.js';

function Field() {
	const board = useSelector((s) => s.board);
	const winner = useSelector((s) => s.winner);
	const dispatch = useDispatch();
	const handleCellClick = (index) => {
		if (winner || board[index] !== '') return;
		dispatch(makeMove(index));
	};
	return <FieldLayout field={board} onCellClick={handleCellClick} />;
}

export default Field;
