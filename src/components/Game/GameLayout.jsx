import React from 'react';
import Information from '../../src/components/Information/Information.jsx';
import Field from '../../src/components/Field/Field.jsx';
import styles from './Game.module.css';
import { useDispatch } from 'react-redux';
import { resetGame } from '../../src/store/actions.js';

function GameLayout() {
	const dispatch = useDispatch();
	return (
		<div className={styles.container}>
			<Information />
			<Field />
			<button className={styles.button} onClick={() => dispatch(resetGame())}>
				Начать заново
			</button>
		</div>
	);
}

export default GameLayout;
