const Header = ({name = 'гость', age, isLoading}) => {

  /* равнозначно isLoading === true*/
  if(isLoading) {
    return <p>Данные загружаются...</p>
  }

  return (
    <div style={{ color: "red" }}>
      <p>Привет, {name}</p>
      {age && <p>Возраст: {age}</p>}
    </div>
  );
};

export default Header;
