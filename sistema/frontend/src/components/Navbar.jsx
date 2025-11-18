import { useEffect, useState } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
export default function Navbar() {

    const [usuario, setUsuario] = useState([]);

    useEffect(
        () => {
            console.log('Navbar montada')
        }, []
    )
    return (
        <div className="container-navbar">
            <nav className='navbar'>
                <h1>SAEP</h1>
            </nav>

            {usuario.map(user => (
                <div key={user.id}>
                    <h2>{user.name}</h2>
                </div>
            ))}            
            <a href='/cadastrarProduto'>Cadastrar Produto</a>
        </div>
    )
}
