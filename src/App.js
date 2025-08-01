import Header from "./components/header";
import Home from "./components/home";
import About from "./components/about";
import Services from "./components/services";
import Contact from "./components/contact";

function App() {
  return (
    <div className="App">
    <Header/> 
    <Home/>
    <About/>
    <Services Title="our services"/>
    <Contact/>
    </div>
  );
}

export default App;
