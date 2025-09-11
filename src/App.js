import Header from "./components/header";
import Home from "./components/home";
import About from "./components/about";
import Services from "./components/services";
import Contact from "./components/contact";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import ThemeProvider from "./context/themecontext";
import './App.css'
import UsersList from "./components/userlist";

function App() {
  return (
    // <div className="App">
    // <Header/> 
    // <Home/>
    // <About/>
    // <Services Title="our services"/>
    // <Contact/>
    // </div>
    <ThemeProvider>
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/users" element={<UsersList/>}/>
      </Routes>
    </Router>
    </ThemeProvider>


  );
}

export default App;
