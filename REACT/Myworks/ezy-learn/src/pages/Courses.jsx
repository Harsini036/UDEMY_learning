import { useEffect, useState } from "react";
import AllCourses from "../components/AllCourses/AllCourses";
import Footer from "../components/MainComponents/Footer";
import Header from "../components/MainComponents/Header";
import PopularTopics from "../components/AllCourses/PopularTopics";
import Instructors from "../components/AllCourses/Instructors";
import BigContainer from "../components/AllCourses/BigContainer";
import CartOverview from "../components/cart/CartOverview";
import Faq from "../components/AllCourses/Faq";

function Courses() {
  const [searchQuery, setSearchQuery] = useState("");
  useEffect(function () {
    document.title = "Ezy Learn | Courses";
  }, []);
  return (
    <>
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showSearch={true}
      />
      <AllCourses searchQuery={searchQuery} />
      <PopularTopics />
      <Instructors />
      <BigContainer searchQuery={searchQuery} />
      <CartOverview />
      <Faq />
      <Footer />
    </>
  );
}

export default Courses;
