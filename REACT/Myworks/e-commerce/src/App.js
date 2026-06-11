import "./App.css";
import "./index.css";
import Navigation from "./components/MainComponents/Navigation";
import HomePage from "./pages/HomePage";
import Footer from "./components/MainComponents/Footer"

function App() {
  return (
    <div className="App">
      <Navigation />
      <div>
        <HomePage />
      </div>
      <Footer />
    </div>
  );
}

export default App;
