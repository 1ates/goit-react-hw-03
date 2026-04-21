import styles from './ContactList.module.css';
import Contact from '../Contact/Contact';

const ContactList = ({ values, onDelete, searchValue }) => {
  const filtered = searchValue
    ? values.filter(value =>
        value.name.toLowerCase().includes(searchValue.toLowerCase())
      )
    : values;
  return (
    <>
      <h2 className={styles.title}>Contact List</h2>
      <div>
        <ul className={styles.list}>
          {filtered.map(value => (
            <li key={value.id} className={styles.card}>
              <Contact contact={value} onDelete={onDelete} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ContactList;
