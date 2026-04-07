import { useState } from 'react';
import UserCard from '../components/UserCard/UserCard';
import UserForm from '../components/UserForm/UserForm';
import { useUsers } from '../context/UserContext';
import useDebounce from '../hooks/useDebounce';
import './UsersPage.css';

const UsersPage = () => {
  const { users, loading, error, addUser } = useUsers();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const normalizedSearch = debouncedSearch.trim().toLowerCase();
  const filteredUsers = !normalizedSearch
    ? users
    : users.filter((user) => {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        return fullName.includes(normalizedSearch);
      });

  return (
    <main className="users-page">
      <header className="users-page__header">
        <h1 className="users-page__title">Users list</h1>
        <p className="users-page__subtitle">Fetch, add and search users with debounce</p>
      </header>

      <section className="users-page__top">
        <UserForm onAddUser={addUser} />

        <div className="users-page__search-block">
          <label className="users-page__search-label" htmlFor="searchUsers">
            Search by name
          </label>
          <input
            id="searchUsers"
            className="users-page__search-input"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Type a user name..."
          />
        </div>
      </section>

      <section className="users-page__content">
        {loading ? <p className="users-page__state users-page__state--loading">Loading...</p> : null}

        {!loading && error ? (
          <p className="users-page__state users-page__state--error">Error: {error}</p>
        ) : null}

        {!loading && !error && users.length === 0 ? (
          <p className="users-page__state users-page__state--empty">No users available</p>
        ) : null}

        {!loading && !error && users.length > 0 && filteredUsers.length === 0 ? (
          <p className="users-page__state users-page__state--empty">No users found</p>
        ) : null}

        {!loading && !error && filteredUsers.length > 0 ? (
          <div className="users-page__list">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
};

export default UsersPage;
