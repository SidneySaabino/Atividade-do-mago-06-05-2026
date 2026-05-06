// 1.
// Sem o link https://... o navegador não encontra o Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 2. Sua configuração do firebase
const firebaseConfig = {
  apiKey: "Sua apiKey",
  authDomain: "Seu authDomain",
  projectId: "Seu projectId",
  storageBucket: "Seu storageBucket",
  messagingSenderId: "Seu messagingSenderId",
  appId: "appId",
  measurementId: "measurementId"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 4. Função de Cadastro ( Usando window.para o HTML enxergar)
window.cadastrarComEmail = function() {
        // Pegar os valores que o usuário digitou
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

        //O que vai enviar para o Firebase criar a conta
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            alert("Sucesso! Usuário: " + userCredential.user.email);
        })
        .catch((error) => {
            alert("Erro: " + error.message);
        });
};