import InformationLayout from './InformationLayout';
import { useSelector } from 'react-redux';

function Information() {
	const winner = useSelector((s) => s.winner);
	const xIsNext = useSelector((s) => s.xIsNext);
	let status = '';
	if (winner === 'DRAW') status = 'Ничья';
	else if (winner) status = `Победа ${winner}`;
	else status = `Ход: ${xIsNext ? 'X' : 'O'}`;
	return <InformationLayout status={status} />;
}

export default Information;
