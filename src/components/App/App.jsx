import { useState, useEffect } from 'react';
import styles from './App.module.css';
import ContactForm from '../ContactForm/ContactForm';
import SearchBox from '../SearchBox/SearchBox';
import ContactList from '../ContactList/ContactList';

const exampleDB = [
  { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
  { id: 'id-5', name: 'Ates Ateş', number: '333-22-11' },
];

function App() {
  const [persons, setPersons] = useState(() => {
    try {
      const savedPersons = localStorage.getItem('saved-persons');
      if (savedPersons !== null) {
        return JSON.parse(savedPersons);
      }
      return exampleDB;
    } catch (err) {
      console.log("localStorage 'getting' error: ", err);
      return exampleDB;
    }
  });
  const [filter, setFilter] = useState('');

  const handleDelete = id => {
    setPersons(prev => prev.filter(person => person.id !== id));
  };

  const handleSave = formValue => {
    setPersons(prev => [...prev, formValue]);
  };

  const handleChange = value => {
    setFilter(value);
  };

  useEffect(() => {
    try {
      localStorage.setItem('saved-persons', JSON.stringify(persons));
    } catch (err) {
      console.log("localStorage 'setting' error: ", err);
      alert('Your data cannot be stored in local storage.');
    }
  }, [persons]);

  return (
    <>
      <div className={styles.container}>
        <h1 className={styles.title}>Phonebook</h1>
        <ContactForm onSubmit={handleSave} />
        <SearchBox value={filter} onUpdate={handleChange} />
        <ContactList
          values={persons}
          onDelete={handleDelete}
          searchValue={filter}
        />
      </div>
    </>
  );
}

export default App;
