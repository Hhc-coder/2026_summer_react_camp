import "../css/Header.css"

const Header = () => {
    return (
        <div className="Header">
            <h1>Today:{new Date().toDateString()}</h1>
        </div>
    );
};
export default Header;