import "./App.css";
import Header from "./components/Header/Header.jsx";
import { useState, useEffect } from "react";
import Home from "./components/Home/Home.jsx";
import Login from "./components/Loginform/login.jsx";
function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    const fetchdata = async () => {
      const respons = await fetch(
        "https://6b058ed9db01cf463608b513.mockapi.io/bookslib/bookslib",
      );
      const format = await respons.json();
      const changedata = format.map((userbook) => ({
        Id: userbook.id,
        Title: userbook.title,
        Author: userbook.author,
        Category: userbook.category,
        Image: userbook.image,
        Price: userbook.price,
      }));
      setBooks(changedata);
    };
    fetchdata();
  }, []);
  const searchdata = books.filter((book) =>
    book.Title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <Header search={search} setSearch={setSearch} />
      <ul className="fine">
        {searchdata.map((data) => (
          <Home userBook={data} key={data.Id} />
        ))}
      </ul>
    </div>
  );
}
export default App;
