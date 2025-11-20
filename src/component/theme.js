import React, { useState, useEffect } from "react";
import "../css/theme.css";

function Theme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // ตั้งค่า class ของ body ตาม isDark
    document.body.className = isDark ? "dark-mode" : "light-mode";
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div
      className={`toggle-switch ${isDark ? "dark" : "light"}`}
      onClick={toggleTheme}
    >
      <div className="icon sun">☀️</div>
      <div className="icon moon">🌙</div>
      <div className={`switch-thumb ${isDark ? "dark" : "light"}`}></div>
    </div>
  );
}

export default Theme;
