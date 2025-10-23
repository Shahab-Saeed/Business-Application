import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import "./App.css";   // ✅ Import your CSS file here
import SectionOfAbout from './components/SectionOfAbout/SectionOfAbout';
import Services from './components/Services/Services';
import Blog from './components/Blog/Blog';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
const App = () => {
  return (
    <div className='App'>

      {/* Components */}
      <Navbar/>
      <Hero/>
      <About/>
      <SectionOfAbout/>
      <Services/>
      <Blog/>
      <Contact/>
      <Footer/>
      <ScrollToTop/>
    </div>
  )
}

export default App
