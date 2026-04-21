import { useState } from "react";

function Square() {
  const [value, setValue] = useState('');

  function handleClick(){
    setValue('X');
  }
  return <button className="square" onClick={handleClick}>{value}</button>;
}
export default function Board() { 
  const [squared, setSquared] = useState(Array(9).fill(null));
  return (
    <div className="board">
      <Square value= {squares[0]}/>
      <Square />
      <Square />
      <Square />
      <Square />
      <Square />
      <Square />
      <Square />
      <Square />
    </div>
  );
}

