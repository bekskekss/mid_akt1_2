import { createContext, useContext, useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const { data, loading, error } = useFetch('https://dummyjson.com/users');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (data?.users) {
      setUsers(data.users);
    }
  }, [data]);

  const addUser = (userData) => {
    const createdUser = {
      id: Date.now(),
      firstName: userData.firstName.trim(),
      lastName: userData.lastName.trim(),
      email: userData.email.trim(),
      age: Number(userData.age),
      image: userData.image || `https://i.pravatar.cc/150?u=${encodeURIComponent(userData.email)}`,
    };

    setUsers((prevUsers) => [createdUser, ...prevUsers]);
  };

  const value = {
    users,
    loading,
    error,
    addUser,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUsers = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUsers must be used inside UserProvider');
  }

  return context;
};

export default UserContext;
