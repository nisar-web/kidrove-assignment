import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import WorkshopDetails from "./components/WorkshopDetails";
import WhyJoin from "./components/WhyJoin";
import LearningOutcomes from "./components/LearningOutcomes";
import FAQ from "./components/FAQ";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <WorkshopDetails />
      <WhyJoin />
      <LearningOutcomes />
      <FAQ />
       <RegistrationForm />
       <Footer/>
       <ToastContainer position="top-right" />
    </>
  );
}

export default App;