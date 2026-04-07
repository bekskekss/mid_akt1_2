import { useState } from 'react';
import './UserForm.css';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  age: '',
};

const UserForm = ({ onAddUser }) => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.firstName.trim()) {
      nextErrors.firstName = 'First name is required';
    }

    if (!form.lastName.trim()) {
      nextErrors.lastName = 'Last name is required';
    }

    if (!form.email.includes('@')) {
      nextErrors.email = 'Email must contain @';
    }

    if (Number(form.age) <= 0) {
      nextErrors.age = 'Age must be greater than 0';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      return;
    }

    onAddUser(form);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      <h2 className="user-form__title">Add user</h2>

      <div className="user-form__field">
        <label className="user-form__label" htmlFor="firstName">
          First name
        </label>
        <input
          className={`user-form__input ${errors.firstName ? 'user-form__input--error' : ''}`}
          id="firstName"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="John"
        />
        {errors.firstName ? <span className="user-form__error">{errors.firstName}</span> : null}
      </div>

      <div className="user-form__field">
        <label className="user-form__label" htmlFor="lastName">
          Last name
        </label>
        <input
          className={`user-form__input ${errors.lastName ? 'user-form__input--error' : ''}`}
          id="lastName"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Doe"
        />
        {errors.lastName ? <span className="user-form__error">{errors.lastName}</span> : null}
      </div>

      <div className="user-form__field">
        <label className="user-form__label" htmlFor="email">
          Email
        </label>
        <input
          className={`user-form__input ${errors.email ? 'user-form__input--error' : ''}`}
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="john@example.com"
        />
        {errors.email ? <span className="user-form__error">{errors.email}</span> : null}
      </div>

      <div className="user-form__field">
        <label className="user-form__label" htmlFor="age">
          Age
        </label>
        <input
          className={`user-form__input ${errors.age ? 'user-form__input--error' : ''}`}
          id="age"
          name="age"
          type="number"
          min="1"
          value={form.age}
          onChange={handleChange}
          placeholder="25"
        />
        {errors.age ? <span className="user-form__error">{errors.age}</span> : null}
      </div>

      <button className="user-form__button" type="submit">
        Add user
      </button>
    </form>
  );
};

export default UserForm;
