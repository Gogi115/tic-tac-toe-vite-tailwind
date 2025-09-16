import PropTypes from 'prop-types';
import styles from './Information.module.css';

function InformationLayout({ status }) {
	return <div className={styles.status}>{status}</div>;
}

InformationLayout.propTypes = {
	status: PropTypes.string.isRequired,
};

export default InformationLayout;
