import PropTypes from 'prop-types';
import styles from './Field.module.css';

function FieldLayout({ field, onCellClick }) {
	return (
		<div className={styles.container}>
			{field.map((cellValue, index) => (
				<button
					className={styles.cell}
					key={index}
					onClick={() => onCellClick(index)}
				>
					{cellValue}
				</button>
			))}
		</div>
	);
}

FieldLayout.propTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	onCellClick: PropTypes.func.isRequired,
};

export default FieldLayout;
