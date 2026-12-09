// lab 15
// import FunctionComponent from "./lab_15/FunctionComponent"
// import ClassComponent from "./lab_15/ClassComponent"

// lab 16
// import Student from "./lab_16/PropsDemo"
// import Parent  from "./lab_16/PropsDemo"
// import PropsUsingCard from "./lab_16/PropsDemo"
// import  Button  from "./lab_16/EventHandling"
// import Display  from "./lab_16/ConditionalRendering"

// lab 16 Extra
// import Navbar from "./lab_16_Extra/Components/Navbar/Navbar"
// import Home from "./lab_16_Extra/Components/Home/Home"
// import Footer from "./lab_16_Extra/Components/Footer/Footer"

// lab 17
// import MapDemo from "./lab_17/MapDemo"
// import StudentDemo from "./lab_17/Student"
// import ProductDemo from "./lab_17/Product"

// lab 20
// import { BrowserRouter, Route, Routes } from "react-router-dom"
// import About from "./lab_20/about"
// import Contact from "./lab_20/contact"
// import Home from "./lab_20/home"
// import Layout from "./lab_20/layout"

// lab 21
// import UseStateDemo from "./lab_21/UseStateDemo";
// import UseEffectDemo from "./lab_21/UseEffectDemo";

// Extra
// import Login_Demo from "./lab_21_Extra/Login_Demo";

// lab 18
// import { useState } from "react";
// import A from "./lab_18/A";
// import A from "./lab_18/Props_Drilling";
// import Login from "./lab_18/Login"; 

// lab 19
// import AppContent from "./lab_19/App_Content";

// lab 22
// import Calculator from "./lab_22/Calculator";
// import ScientificCalculator from "./lab_22/scientificCalculator";

// lab 23
// import StudentCRUD from "./lab_23/StudentCRUD";

// lab 24
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import StudentList from "./lab_24/StudentList";
// import StudentForm from "./lab_24/StudentForm";
// import StudentDetail from "./lab_24/StudentDetail";

// lab 25
import { UserProvider } from "./lab_25/context/useContext";

function App() {
  // const [name, setName] = useState(" ")
  return (
    <>
      {/* lab 15 */}
      {/* <FunctionComponent/> */}
      {/* <ClassComponent /> */}

      {/* lab 16 */}
      {/* <Student name="Priyanshi" branch="CSE" semester="5"/> */}
      {/* <Parent /> */}
      {/* <PropsUsingCard /> */}
      {/* <Button /> */}
      {/* <Display /> */}

      {/* lab 16 Extra */}
      {/* <Navbar />
      <Home />
      <Footer /> */}

      {/* lab 17 */}
      {/* <MapDemo /> */}
      {/* <StudentDemo /> */}
      {/* <ProductDemo /> */}

      {/* lab 20 */}
      {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter> */}

      {/* lab 21 */}
      {/* <UseStateDemo /> */}
      {/* <UseEffectDemo /> */}

       {/* Extra */}
      {/* <Login_Demo />  */}

      {/* lab 18 */}
      {/* <div className="container mt-4 mb-4">
        <div className="card shadow p-3 mx-auto" style={{ maxWidth: "500px" }}>
          <h2 className="text-center text-primary mb-3">
            Property Drilling 
          </h2>

          <A name={name} setName={setName} />
        </div>
      </div> */}

      {/* <Login /> */}

      {/* lab 19 */}
      {/* <AppContent /> */}

      {/* lab 22 */}
      {/* <Calculator /> */}
      {/* <ScientificCalculator /> */}

      {/* lab 23 */}
      {/* <StudentCRUD /> */}

      {/* lab 24 */}
      {/* <BrowserRouter>
      <Routes>
          <Route index path="/" element={<StudentList/>} />
          <Route path="/add" element={<StudentForm/>} /> 
          <Route path="/edit/:id" element={<StudentForm/>} />
          <Route path="/detail/:id" element={<StudentDetail/>} />
      </Routes>
    </BrowserRouter> */}

    {/* lab 25 */}
    <UserProvider />
    </>
  );
}

export default App;
