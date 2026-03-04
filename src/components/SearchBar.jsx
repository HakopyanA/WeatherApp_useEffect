import { useState, useEffect } from "react";

function SearchBar({ city, setCity, search, loading }) {
  const [inputValue, setInputValue] = useState(city);

  useEffect(() => {
    setInputValue(city);
  }, [city]);

  const handleSearch = () => {
    const trimmed = inputValue.trim();
    if (trimmed) {
      setCity(trimmed);
      search(trimmed);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search">
      <input
        type="text"
        placeholder="Enter city name"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        spellCheck={false}
      />
      <button onClick={handleSearch} disabled={loading}>
        <img src="/images/search.png" alt="Search" />
      </button>
    </div>
  );
}

export default SearchBar;