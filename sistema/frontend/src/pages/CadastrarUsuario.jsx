import axios from 'axios'

const API = axios.create({
    baseURL: "http://localhost:3000",
    timeout: 8000,
});


export default function CadastrarUsuario() {

    const [loginEmail, setLoginEmail] = useState("");
    const [loginSenha, setLoginSenha] = useState("");
    const doLogin = async (e) => {
        e?.preventDefault();
        if (!notEmpty(loginEmail) || !notEmpty(loginSenha)) {
            alert("Informe email e senha.");
            return;
        }
        try {
            const { data } = await API.post("/auth/login", {
                email: loginEmail,
                senha: loginSenha,
            });
            setUser(data);
            setView("home");
            setLoginEmail("");
            setLoginSenha("");
        } catch (err) {
            alert(err?.response?.data?.error || "Falha no login");
        }
    };


    return (
        <div>
            <h1>Cadastrar Usuário</h1>
            <form>
                <input type="text" placeholder="Nome" />
                <input type="email" placeholder="E-mail" />
                <input type="password" placeholder="Senha" />
                <button type="submit">Cadastrar</button>
            </form>
        </div>
    )
}
