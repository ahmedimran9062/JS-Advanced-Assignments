import "./SearchBar.css";

function SearchBar(props) {
  return (
    <div className="searchContainer">
      <label htmlFor="search">
        <svg
          width="42"
          height="42"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 5H3" />
          <path d="M10 12H3" />
          <path d="M10 19H3" />
          <circle cx="17" cy="15" r="3" />
          <path d="m21 19-1.9-1.9" />
        </svg>
        <input
          type="text"
          id="search"
          placeholder="Search your todos"
          onChange={(e) => props.setSearchText(e.target.value)}
        />
      </label>
    </div>
  );
}

export default SearchBar;
