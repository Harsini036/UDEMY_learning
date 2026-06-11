import { homeCarouselData } from "../../data/CarouselData";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

const items = homeCarouselData.map((item) => (
  <img className="cursor-pointer" role="presentation" src={item.image} alt="" />
));
function MainCarousel() {
  return (
    <div className="-z-10">

    <AliceCarousel
      items={items}
      disableButtonsControls
      autoPlay
      autoPlayInterval={2000}
      infinite
      />
      </div>
  );
}

export default MainCarousel;
