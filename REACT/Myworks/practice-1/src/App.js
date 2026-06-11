import { useEffect, useState } from "react";
import "./App.css";
import { countries } from "./countries";

function App() {
  const [country, setCountry] = useState();
  return (
    <div className="App">
      <Countries country={country} setCountry={setCountry} />
      <Cities country={country} />
    </div>
  );
}

function Countries({ country, setCountry }) {
  //console.log(countries);
  console.log(country);
  return (
    <div>
      <h3>Select a country</h3>
      <select value={country} onChange={(e) => setCountry(e.target.value)}>
        <option value="">--Please choose a country--</option>
        {countries.map((country) => (
          <option key={country.name}>{country.name}</option>
        ))}
      </select>
    </div>
  );
}

function Cities({ country }) {
  const [country1, setCountry1] = useState({});

  useEffect(() => {
    let country2 = countries.filter((country1) => country1.name === country);
    console.log(country2)
    setCountry1(country2);
  }, [setCountry1, country]);

  const cities = country1[0]?.cities;

  return (
    <div>
      <h3>Select a City</h3>
      <select>
        <option value="">--Please choose a city from selected country--</option>
        {cities?.map((city) => (
          <option key={city}>{city}</option>
        ))}
      </select>
    </div>
  );
}

export default App;
