import styles from './ContactForm.module.css';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { nanoid } from 'nanoid';
import { useId } from 'react';

const PhonebookSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'Too short for the name!')
    .max(50, 'Too long for the name!')
    .required('Name is required!'),
  number: Yup.string()
    .min(3, 'Too short for the number!')
    .max(50, 'Too long for the number!')
    .required('Number is required!'),
});

const ContactForm = ({ onSubmit }) => {
  const nameFieldId = useId();
  const numberFieldId = useId();

  const handleSubmit = (values, actions) => {
    onSubmit({ id: nanoid(), name: values.name, number: values.number });
    actions.resetForm();
    return;
  };

  return (
    <>
      <h2 className={styles.title}>Contact Form</h2>
      <Formik
        initialValues={{ name: '', number: '' }}
        onSubmit={handleSubmit}
        validationSchema={PhonebookSchema}
      >
        <Form className={styles.form}>
          <div className={styles.flexColumn}>
            <div className={styles.flexField}>
              <label htmlFor={nameFieldId}>Name</label>
              <Field
                id={nameFieldId}
                type="text"
                name="name"
                className={styles.input}
              />
              <ErrorMessage
                className={styles.span}
                name="name"
                component="span"
              />
            </div>
            <div className={styles.flexField}>
              <label htmlFor={numberFieldId}>Number</label>
              <Field
                id={numberFieldId}
                type="text"
                name="number"
                className={styles.input}
              />
              <ErrorMessage
                className={styles.span}
                name="number"
                component="span"
              />
            </div>
            <button type="submit" className={styles.submitBtn}>
              Add contact
            </button>
          </div>
        </Form>
      </Formik>
    </>
  );
};

export default ContactForm;
