import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import HomeSectionCard from "./HomeSectionCard";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { Button } from "@mui/base";

function SampleNextArrow(props) {
  const { className, onClick } = props;

  return (
    <Button
      variant="contained"
      className={className}
      onClick={onClick}
      sx={{
        position: "absolute",
        top: "8rem",
        right: "0rem",
        bgcolor: "white",
      }}
      aria-label="next"
    >
      <ChevronLeftIcon sx={{ transform: "rotate(180deg)", color: "black" }} />
    </Button>
  );
}

function SamplePrevArrow(props) {
  const { className, onClick } = props;

  return (
    <Button
      variant="contained"
      className={className}
      onClick={onClick}
      sx={{
        position: "absolute",
        top: "8rem",
        right: "0rem",
        bgcolor: "white",
      }}
      aria-label="next"
    >
      <ChevronLeftIcon sx={{ transform: "rotate(0deg)", color: "black" }} />
    </Button>
  );
}

function MenKurtiCarousel({ data, sectionName }) {
  var settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="px-4 lg:px-8 border border-gray-300">
      <h2 className="text-xl font-extrabold text-gray-700 py-5">
        {sectionName}
      </h2>
      <Slider {...settings}>
        {data.slice(0, 9).map((item) => (
          <HomeSectionCard product={item} key={item.imageUrl} />
        ))}
      </Slider>
    </div>
  );
}

export default MenKurtiCarousel;
