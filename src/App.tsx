// import { useState } from "react";
import {Routes, Route } from "react-router-dom";
import Header from "./components/header"
import Home from "./pages/home"
import Programs from "./pages/programs";
import Footer from "./components/footer"
import Admission from "./pages/admission";
import About from "./pages/about";
import Contact from "./pages/contactUs";
import PortalLogin from "./pages/PortalLogin";

import News from "./pages/News";
import NewsDetails from "./pages/NewsDetails";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
// import ProgramDetails from "./pages/ProgramDetails";
function App(){
  
 return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} ></Route>
        <Route path="/program" element={<Programs />} ></Route>
        <Route path='/admission' element= {<Admission />}></Route>
        <Route path="/about" element= {<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/portal" element={<PortalLogin />}></Route>
        <Route path="/news" element={<News />} />
        <Route path="/news/:slug" element={<NewsDetails />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:slug" element={<EventDetails />} />
        {/* <Route path="/programs/:category" element={<ProgramDetails />} />
        <Route path="/programs/:category/:faculty" element={<ProgramDetails />} /> */}
      </Routes>
      <Footer />
    </div>
  )
}
export default App