// Props = värden som en komponent får utifrån, från sin förälder (App).
// Header får ETT värde: count, som är ett tal (antal saker i korgen).
type HeaderProps = {
    count: number;
};


// En komponent är en funktion som ger tillbaka JSX (HTML-liknande kod).
// Namnet MÅSTE börja med stor bokstav.
// { count } plockar ut count ur props.
function Header({ count}: HeaderProps) {
    return (
        <header className="header">
        <h1>GameZone</h1>
        {/* { } betyder "här kommer JavaScript". React byter ut {count} mot siffran. */}
        <button className="cart-button">Varukorg ({count})</button>
        </header>
    );
}
// export default = andra filer kan importera den här komponenten.
export default Header;