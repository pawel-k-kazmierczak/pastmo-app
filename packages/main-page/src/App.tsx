/** @jsx jsx */
import { jsx, css } from '@emotion/core';
import logoRed from './logo-red.png';
import logoBlue from './logo-blue.png';
import './App.css';
import { useState } from 'react';
import { COLORS, THEMES } from './Colors';

const App = () => {
  const [layout, setLayout] = useState(THEMES.LIGHT);

  const toggleLayout = () => {
    setLayout(layout === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT);
  }

  return (
    <div className="App">
      <div
        css={css`
          position:absolute;
          right:0;
          cursor:pointer;
          color: ${COLORS[layout].CHANGE_BUTTON};
          font-size:10px;
          `}
        onClick={toggleLayout}
      >change layout</div>
      <header className="App-header"

        css={css` 
              background-color: ${COLORS[layout].BACKGROUND_COLOR};
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: space-around;
              flex-wrap: wrap;
              font-size: calc(10px + 2vmin);
              color: ${COLORS[layout].TEXT_COLOR};`}>
        <img src={layout === THEMES.LIGHT ? logoBlue : logoRed}
          css={css`height: 40vmin;`}
          alt="logo" />
        <div>Profesjonalne usługi IT</div>
      </header>
    </div>
  );
}

export default App;
