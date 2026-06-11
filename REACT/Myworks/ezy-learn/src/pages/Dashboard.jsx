import Header from "../components/MainComponents/Header";
import Footer from "../components/MainComponents/Footer";
import MainSection from "../components/MainPage/MainSection";
import CourseContainer from "../components/MainPage/CourseContainer";
import Testimonials from "../components/MainPage/Testimonials";
import TopCategories from "../components/MainPage/TopCategories";
function Dashboard() {
  return (
    <div>
      <Header />
      <MainSection />
      <CourseContainer />
      <Testimonials />
      <TopCategories />
      <Footer />
    </div>
  );
}

export default Dashboard;
