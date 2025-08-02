import React, { useEffect, useState } from 'react';

const MyAccount = () => {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    setUserName(storedName);
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Welcome {userName ? userName : 'Guest'}</h2>
      <p>You can view your orders, profile details, and logout from here.</p>
    </div>
  );
};

export default MyAccount;
