import './App.css'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Register from './components/Register'
import Homepage from './components/Homepage'
import Breadcrumb from './components/Breadcrumb'
import Footer from './components/Footer'

function App() {


  return (
    <>
    <Navbar/>
    <Breadcrumb/>
      {/* <Login/> */}
      {/* <Register /> */}
      <Homepage/>
      {/* <Appointment /> */}
      <Footer />
    </>
  )
}

export default App
