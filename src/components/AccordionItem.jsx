import { useEffect, useRef } from 'react';

export default function AccordionItem({ title, lines }) {
  const checkboxRef = useRef(null);
  const chestRef = useRef(null);

  useEffect(() => {
    const checkbox = checkboxRef.current;
    const chest = chestRef.current;
    if (!checkbox || !chest) return;

    const handleChange = () => {
      if (checkbox.checked) {
        chest.src = `/images/сундук открывается.gif?t=${Date.now()}`;
      } else {
        chest.src = `/images/сундук закрывается.gif?t=${Date.now()}`;
        setTimeout(() => {
          if (chest) chest.src = `/images/сундук.png`;
        }, 1300);
      }
    };

    checkbox.addEventListener('change', handleChange);
    return () => checkbox.removeEventListener('change', handleChange);
  }, [title]);

  return (
    <div className="accordion">
      <input type="checkbox" id={title} ref={checkboxRef} />
      <label htmlFor={title}>
        <span>{title}</span>
        <img 
          ref={chestRef}
          src="/images/сундук.png"
          className="chest"
          alt="chest"
        />
      </label>
      <div className="accordion-content">
        {lines.map((line, index) => (
          <p key={index}>
            {index + 1}) {line}
          </p>
        ))}
      </div>
    </div>
  );
}