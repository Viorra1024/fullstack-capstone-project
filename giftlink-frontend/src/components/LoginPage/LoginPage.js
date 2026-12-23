import React, { useState } from 'react';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [incorrect, setIncorrect] = useState('');
  const bearerToken = sessionStorage.getItem('auth-token');

  const handleLogin = async () => {
    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Authorization': bearerToken ? `Bearer ${bearerToken}` : '',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const json = await response.json();
    if (json.authtoken) {
      sessionStorage.setItem('auth-token', json.authtoken);
      sessionStorage.setItem('name', json.userName);
      sessionStorage.setItem('email', json.userEmail);
    } else {
      setIncorrect('Wrong password. Try again.');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      {incorrect && <p>{incorrect}</p>}
    </div>
  );
}

export default LoginPage;
