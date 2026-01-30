import { Outlet } from "react-router-dom";

export const Layout: React.FC = () => {
  return (
    <div>
      <p>Привет, я layout</p>
      <Outlet /> {/*Тут начнут отрисовываться компоненты дочерних роутов */}
      <p>И это тоже layout</p>
    </div>
  );
};
