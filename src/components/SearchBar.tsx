type SerachBarProps = {
    value: string;
    onChange: (text: string) => void;
      // (text: string) => void betyder: en funktion som tar emot text och inte ger något tillbaka.
};

function SearchBar({ value, onChange }: SerachBarProps) {
    return (
        <input type="text"
        className="search"
        placeholder="Sök produkt..."
        value={value}
        // Varje gång användaren skriver körs den här funktionen.
       // event.target.value = texten som står i rutan just nu.
        onChange={(event) => onChange(event.target.value)}
        />

    );
}

export default SearchBar;

