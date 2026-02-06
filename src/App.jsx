import './App.css'
import Header from './components/Header' 
import Footer from './components/Footer'

function App() {
  const y=[2024,2025,2026];
  const c={name:"Devansh", location:"Gaziabad" , college:"KIET"}
  return (
    <div>

      <Header title="My First React App"/>

     {/* <Footer year={y} name="Dev"/> */}
     <Footer year={y} company={c} />
    </div>
  )
}

export default App
