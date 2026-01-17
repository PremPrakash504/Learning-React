

function Login() {
  

  const handleSubmit = (e) => {
    e.preventDefault(); // page reload rokna

    console.log("Email:", email);
    console.log("Password:", password);
    alert("Login Clicked!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
