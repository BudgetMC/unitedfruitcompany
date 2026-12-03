import { CaretDownFill, CaretUpFill } from "react-bootstrap-icons";
import styles from './TagDisplay.module.css';

interface Props {
  display: boolean;
}

const TagToggle: React.FC<Props> = ({ display }) => {
  const getIcon = () => {
    if (display) {
      return <CaretUpFill />;
    } else {
      return <CaretDownFill />;
    }
  };

  return (
    <button
      aria-expanded={display}
      aria-label={display ? "Hide tags" : "Show tags"}
      className={styles.toggleButton}
      type="button"
    >
      {getIcon()}
    </button>
  );
};

export default TagToggle;
