import { useState } from "react";

function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <div className="search-demo">
      <input
        type="text"
        placeholder="Type here..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p className="search-output">Uppercase: {query.toUpperCase() || "..."}</p>
    </div>
  );
}

export default SearchBar;
