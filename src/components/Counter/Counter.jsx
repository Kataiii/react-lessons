import { useState } from "react";

import './Counter.css';

const Counter = () => {
    const [count, setCount] = useState(0);

    const handleClick = () => {
        const tmpCount = count+1;
        setCount(tmpCount); //count++ - ошибка
        console.log(tmpCount);
    }

    const handleClick2 = () => {
        setCount(prev => prev+1); //0
        setCount(prev => prev+1); //1
    }

    const getCountWitnString = () => {
        return `Счет: ${count}`; // При работе со строками ставится ${}
    }

    return (
        <>
            <p id="" className="Counter__Title">Счет: {count}</p>
            <p>{getCountWitnString()}</p>  {/*Приработе с jsx разметкой просто {} */}
            <button style={{fontSize: 15, color: 'green'}} onClick={handleClick}>Увеличить счетчик</button>
            <button onClick={handleClick2}>Увеличить на 2</button>
        </>
    )
}

export default Counter;