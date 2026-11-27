import './Home.css'
function Home(props) {
  const { userBook } = props;
  const { Author, Title, Price, Image, Category } = userBook;
  return (
    <li className='card'>
        <img src={Image} />
        <h1>{Title}</h1>
        <h1>{Author}</h1>
        <p>${Price}</p>
        <p>{Category}</p>
    </li>
  );
}
export default Home;
