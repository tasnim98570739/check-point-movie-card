import logo from './logo.svg';
import './App.css';

function App() {
  const[movies,setmovies]=usestate([{
    title:"spaider man",
    description: "action movies",
    posterURL:"https://www.spiderman.com/spiderman.jpg",
    rating:5,
  
  }])
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
