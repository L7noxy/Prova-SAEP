import { createBrowserRouter } from "react-router-dom"
import Home from "../pages/Home.jsx"
import CadastrarProduto from "../pages/CadastrarProduto.jsx"
import Produtos from "../pages/Produtos.jsx"


const router = createBrowserRouter([
    { path: '/', element: <Home />, },
    { path: '/produtos', element: <Produtos />, },
    { path: '/cadastrarProduto', element: <CadastrarProduto />, },
])

export default router;