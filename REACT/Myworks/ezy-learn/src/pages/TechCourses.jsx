import { useState } from "react";
import Instructors from "../components/AllCourses/Instructors";
import Footer from "../components/MainComponents/Footer";
import Header from "../components/MainComponents/Header";
import AllTechCourses from "../components/TechPage/AllTechCourses";
import PopularTechTopics from "../components/TechPage/PopularTechTopics";
import CartOverview from "../components/cart/CartOverview";

function TechCourses() {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <>
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showSearch={true}
      />
      <AllTechCourses searchQuery={searchQuery} />
      <PopularTechTopics />
      <Instructors />
      <CartOverview />
      <Footer />
    </>
  );
}

export default TechCourses;
