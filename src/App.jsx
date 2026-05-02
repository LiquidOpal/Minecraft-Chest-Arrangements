import { useState, useEffect } from 'react';
import { chestArrangements } from './dataLoader';
import AccordionItem from './components/AccordionItem';

function App() {
  const [offset, setOffset] = useState(0);
  const [bgImage, setBgImage] = useState('minecraft day.png');
  const [timeImg, setTimeImg] = useState('☀️');

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      let hours = (now.getHours() + offset) % 24;
      if (hours < 0) hours += 24;

      let newBg = 'minecraft_night.png';
      let newImg = '🌙';

      if (hours >= 17 && hours < 19) {
        newBg = 'minecraft_evening.png';
        newImg = '🌅';
      } else if (hours >= 6 && hours < 18) {
        newBg = 'minecraft_day.png';
        newImg = '☀️';
      }

      setBgImage(newBg);
      setTimeImg(newImg);
    };

    calculateTime();
  }, [offset]);

  return (
    <div 
      className="app"
      style={{
        backgroundImage: `url(/images/${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        padding: '20px'
      }}
    >
      <div className="minecraft-chat">
        <span className="chat-text">&gt; /time add </span>
        <input 
          type="number" 
          id="timeOffset"
          value={offset}
          onChange={(e) => setOffset(Number(e.target.value))}
          className="chat-input"
        />
      </div>

      <div className="torso">
        <div className="book-cover">
          <div className="book">
            <h1>Мои варианты расстановки сундуков для майнкрафта</h1>

            {chestArrangements.map((item) => (
              <AccordionItem 
                key={item.name}
                title={item.name}
                lines={item.lines}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;