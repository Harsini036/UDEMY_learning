import { useState } from "react";
import Instructors from "../components/AllCourses/Instructors";
import Footer from "../components/MainComponents/Footer";
import Header from "../components/MainComponents/Header";
import AllNonTechCourses from "../components/NonTechPage/AllNonTechCourses";
import PopularNonTechTopics from "../components/NonTechPage/PopularNonTechTopics";
import CartOverview from "../components/cart/CartOverview";

function NonTechCourses() {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <>
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showSearch={true}
      />
      <AllNonTechCourses searchQuery={searchQuery} />
      <PopularNonTechTopics />
      <Instructors />
      <CartOverview />
      <Footer />
    </>
  );
}

export default NonTechCourses;
