import MainCarousel from "../components/MainComponents/MainCarousel";
import MenKurtiCarousel from "../components/MainComponents/MenKurtiCarousel";
import { mens_kurta } from "../data/MensKurta";

function HomePage() {
  return (
    <div>
      <MainCarousel />
      <div className="spacy-y-10 py-20 flex flex-col justify-center px-5 lg:px-10">
        <MenKurtiCarousel data={mens_kurta} sectionName={"Men's kurta"}/>
        <MenKurtiCarousel data={mens_kurta} sectionName={"Men' Shirt"}/>
        <MenKurtiCarousel data={mens_kurta} sectionName={"Women's Dress"}/>
      </div>
    </div>
  );
}

export default HomePage;
