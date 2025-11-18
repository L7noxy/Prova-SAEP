import './Home.css'
import Navbar from '../components/Navbar.jsx'
import axios from 'axios'

const API = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 8000,
});

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="container-home">
          <h1>SAEP - Estoque de Ferramentas</h1>    
      </div>
    </div>
  )
}
