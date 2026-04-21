import styles from './SearchBox.module.css';

const SearchBox = ({ value, onUpdate }) => {
  return (
    <>
      <h2 className={styles.title}>SearchBox</h2>
      <div className={styles.search}>
        <label className={styles.label} htmlFor="searchBox">
          Find contacts by name
        </label>
        <input
          className={styles.input}
          type="text"
          name="search"
          id="searchBox"
          placeholder="Enter name"
          value={value}
          onChange={event => onUpdate(event.target.value)}
        />
      </div>
    </>
  );
};

export default SearchBox;
