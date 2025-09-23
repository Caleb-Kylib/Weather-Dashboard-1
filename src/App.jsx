import SearchBar from "./components/SearchBar";

function App() {
  const handleSearch = (city) => {
    console.log("Searching weather for:", city);
    // Later: will call API utils here
  };

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">🌦️ Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
    </div>
  );
}

export default App;
