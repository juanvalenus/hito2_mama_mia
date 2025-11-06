//header
import headerImg from "../assets/img/Header.jpg";

const Header = () => {
  return (
    <header
      style={{
        backgroundImage: `url(${headerImg})`,
        padding: "2rem",
        color: "white",
        textAlign: "center",
      }}
    >
      <h1>Bienvenido a Pizzeria Mama Mia</h1>
      <p>Las mejores pizzas al mejor precio</p>
    </header>
  );
};

export default Header;


