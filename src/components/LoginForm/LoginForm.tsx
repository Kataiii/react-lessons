import { ChangeEvent, useEffect, useState } from "react";

type AuthData = {
  email: string;
  password: string;
};

const LoginForm: React.FC = () => {
  const [authData, setAuthData] = useState<AuthData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<AuthData>({
    email: "",
    password: "",
  });

  const handleFormChange = (e: ChangeEvent<HTMLFormElement>) => {
    setAuthData({ ...authData, [e.target.name]: e.target.value }); // [e.target.name] - динамическое поле

    // Громоздко, если слишком много полей
    // if(e.target.name === 'email'){
    //     setAuthData({...authData, email: e.target.value});
    // } else if(e.target.name === 'password'){
    //     setAuthData({...authData, password: e.target.value});
    // }
  };

  const validateForm = () => {
    let isValid: boolean = true;
    if (authData.email === "") {
      isValid = false;
      setErrors((prev) => {
        return { ...prev, email: "Почта не должна быть пустой" };
      });
    }

    if (authData.password === "") {
      isValid = false;
      setErrors((prev) => {
        return { ...prev, password: "Пароль не должна быть пустой" };
      });
    }

    return isValid;
  };

  const handleFormSubmit = (e: any) => {
    e.preventDefault(); // Прерывания действия, которое заложено браузером

    //Проверка данных
    const isValid = validateForm();

    if (isValid) console.log("Данные формы: ", authData);
    else console.log("Данные неверные");
  };

  const handleFormDelete = (e: any) => {
    e.preventDefault();
    setAuthData({
      email: "",
      password: "",
    });
  };

  const cleanError = (e: any) => {
    setErrors({ ...errors, [e.target.name]: "" });
  };

  return (
    <form onChange={handleFormChange}>
      <p>Форма авторизации</p>
      <div>
        <input
          value={authData.email}
          type="text"
          placeholder="mail@mail.ru"
          name="email"
          onFocus={cleanError}
        />
        <p>{errors.email}</p>
      </div>

      <div>
        <input
          value={authData.password}
          type="password"
          placeholder="********"
          name="password"
          onFocus={cleanError}
        />
        <p>{errors.password}</p>
      </div>

      <button onClick={handleFormSubmit}>Отправить</button>
      <button onClick={handleFormDelete}>Очистить</button>
    </form>
  );
};

export default LoginForm;
