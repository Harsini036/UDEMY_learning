import Spinner from "./Spinner";
import CountryItem from "./CountryItem";
import styles from "./CountryList.module.css";
import Message from "../../starter/components/Message";
import { useCities } from "../contexts/CitiesContext";

const flagemojiToPNG = (flag) => {
  var countryCode = Array.from(flag, (codeUnit) => codeUnit.codePointAt())
    .map((char) => String.fromCharCode(char - 127397).toLowerCase())
    .join("");
  return (
    <img src={`https://flagcdn.com/24x18/${countryCode}.png`} alt="flag" />
  );
};

function CountriesList() {
  const { cities, isLoading } = useCities();
  if (isLoading) return <Spinner />;
  if (!cities.length)
    return (
      <Message message="Add your first Countries by clicking on a city on the map" />
    );

  const countries = cities.reduce((arrAcc, city) => {
    if (!arrAcc.map((el) => el.country).includes(city.country))
      return [
        ...arrAcc,
        { country: city.country, emoji: flagemojiToPNG(city.emoji) },
      ];
    else return arrAcc;
  }, []);

  return (
    <ul className={styles.countryList}>
      {countries.map((country) => (
        <CountryItem country={country} key={country.country} />
      ))}
    </ul>
  );
}

export default CountriesList;
