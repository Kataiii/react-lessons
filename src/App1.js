import logo from './logo.svg';
import './App.css';
import Header from './components/Header/Header';
import Counter from './components/Counter/Counter';
import { useEffect, useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([
    {id: 1, name: 'Убраться дома'},
    {id: 2, name: 'Помыть посуду'}
  ]);

  const [isLoading, setIsLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Будет перерисовка");
  })

  useEffect(() => {
    console.log("Будет вызван только при монтировании");
  }, [])

  useEffect(() => {
    console.log("Будет вызван при изменении isLoading ", isLoading);
    console.log("Будет вызван при изменении count ", count);

  }, [isLoading, count])

  const handleClick = () => {
    setIsLoading(prev => !prev);
  }

  const handle = () => setCount(prev => prev+1);

  // Ctrl + K + C - закоментировать
  // Ctrl + K + U - расскоментировать

  // Как запустить сторонний проект:
  // 1) Перейти в папку с проектом
  // 2) npm i (npm install) - установка всех библиотек
  // 3) npm start - запуск проекта

  return (
     <>
      <div className="App">
        <p>{count}</p>
        <button onClick={handle}>Изменить счетчик</button>

        <button onClick={handleClick}>Загрузить данные</button>
        {
          isLoading ? <p>Загрузка данных ...</p>
          : tasks.map(task => <div key={task.id}>
            <p>№ {task.id}</p>
            <p>{task.name}</p>
          </div>)
        }

        {/* <Header name="Елена" age={26}/>
        <Header name={"Петр"}/>
        <Header name={"Иван"}/>
        <Header/>
        <Header isLoading={true}/> 
        <Counter/> */}
      </div>
    </>
  );
}

export default App;
