import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple check (you can replace with real authentication)
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <form 
        onSubmit={handleSubmit} 
        style={{ 
          display: "flex", 
          flexDirection: "column", 
          width: "300px", 
          padding: "20px", 
          border: "1px solid #ccc", 
          borderRadius: "8px" 
        }}
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>
        
        <label>Email:</label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ marginBottom: "15px", padding: "8px" }}
        />

        <label>Password:</label>
        <input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ marginBottom: "15px", padding: "8px" }}
        />

        <button 
          type="submit" 
          style={{ padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "5px" }}
        >
          Login
        </button>

        {/* Show success message after login */}
        {isLoggedIn && (
          <p style={{ marginTop: "15px", color: "green", textAlign: "center" }}>
            Login Successful
          </p>
        )}
      </form>
    </div>
  );
}

export default App; 