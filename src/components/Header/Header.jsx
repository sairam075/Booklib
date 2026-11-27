import "./Header.css";
function Header({ search, setSearch }) {
  return (
    <div className="nav">
      <div className="icon">
        <div className="icon">
          <img src="src/book.jpg" />
        </div>
        <div>
          <h2>Discover your next Book</h2>
          <p>Explore add manage your favorite</p>
        </div>
      </div>
      <ul className="list">
        <li>Home</li>
        <li>About</li>
        <li>Cart</li>
      </ul>
      <div>
        <input
          type="search"
          placeholder="search"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />
      </div>
    </div>
  );
}
export default Header;
