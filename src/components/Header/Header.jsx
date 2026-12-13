import "./Header.css";

function Header() {
  const today = new Date(Date.now());
  const date = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <header className="header">
      <h1 className="headerText">The Docket</h1>
      <div>
        <p className="headerDate">{date}</p>
      </div>
    </header>
  );
}

export default Header;
