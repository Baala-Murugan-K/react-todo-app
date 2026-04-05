import React from "react";  
const SearchItem = ({ search, setSearch }) => {
  return (
    <form className="searchForm"
        onSubmit={(e) => e.preventDefault()}
    >
        <label htmlFor="searchItem">Search Item</label>
        <input
            autoFocus
            id="searchItem"
            type="text"
            role="searchBox"
            placeholder="Search Item"
            required
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />  
    </form>
  )
};

export default SearchItem;
