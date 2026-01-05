import Navber from "./Components/Navber";
import Home from "./Components/Home";
import About from "./Pages/About";
import Skills from "./Pages/Skills";
import Contact from "./Pages/Contact";

function App (){
  return(
    <div className="bg-[#2c4d6d]">
      <Navber></Navber>
      <Home></Home>
      <About></About>
      <Skills></Skills>
      <Contact></Contact>
    </div>
  );
}

export default App;



// bg-linear-to-r/srgb from-rose-300 to-orange-200"