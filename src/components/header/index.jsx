import "./Header.css";
import logo from "../../assets/kharcha-logo.svg";
function Header() {
  return (
    <header>
      <a href="index.html">
        <img src={logo} alt="Kharcha" className="logo" />
      </a>
      <p className="totalExpense">Rs. 71,150</p>
      <p className="totalLabel">spent so far</p>
    </header>
  );
}
export default Header;
