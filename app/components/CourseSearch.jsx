"use client";

import { useState } from "react";

const CourseSearch = ({getSearchresult}) => {
  const [query, setQuery] = useState("");
  const handleSubmit = async (e)=> {
    e.preventDefault();
    const res = await fetch(`/api/courses/search?query=${query}`)
    const courses = await res.json();
    getSearchresult(courses);
  }
  return (
    <form className="search-form" onSubmit={handleSubmit} action="">
      <input
        type="text"
        className="search-input"
        placeholder="search courses..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="search-button">search</button>
    </form>
  );
};

export default CourseSearch;
