import NavBar from "./components/NavBar.jsx";
import Greeting from "./components/Greeting.jsx";
import Banner from "./components/Banner.jsx";
import Card from "./components/Card.jsx";
import Button from "./components/Button.jsx";
import Testimonial from "./components/Testimonial.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      <NavBar />
      <Greeting />
      <Banner />
      <Card />
      <Button text="Buy Now" color="green" />
      <Testimonial />
      <Footer />
    </>
  );
}

export default App;