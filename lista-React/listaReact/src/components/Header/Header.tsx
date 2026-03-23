import  {Link} from "react-router-dom";
import "./Header.css";

function Header() {

  return (
    <div className="nav">
      <Link className="nav-link" to="/">Usuarios</Link>
      <Link className="nav-link" to="/sobrenosotros">Sobre Nosotros</Link>
    </div>
  )
}

export default Header