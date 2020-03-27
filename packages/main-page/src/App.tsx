/** @jsx jsx */
import { jsx, css } from '@emotion/core';
import logo from './logo-red.png';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header"
        css={css` 
              background-color: #282c34;
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: space-around;
              flex-wrap: wrap;
              font-size: calc(10px + 2vmin);
              color: white;`}>
        <img src={logo} className="App-logo" alt="logo" />
        <div>Profesjonalne usługi IT</div>
      </header>
    </div>
  );
}

export default App;
