import React from "react";

function Header({ currentTheme, toggleTheme }) {
  return (
    <header className="header">
      <h1>To-Do List</h1>
      <button onClick={toggleTheme} className="btn-theme-toggle">
        {currentTheme === "light" ? "Dark" : "Light"} Mode
      </button>
    </header>
  );
}

export default Header;
