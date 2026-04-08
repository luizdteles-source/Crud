import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("form");
const lista = document.getElementById("lista");

let editId = null;

// CREATE
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    if (editId) {
        await updateDoc(doc(db, "usuarios", editId), {
            nome,
            email
        });
        editId = null;
    } else {
        await addDoc(collection(db, "usuarios"), {
            nome,
            email
        });
    }

    form.reset();
    carregarDados();
});

// READ
async function carregarDados() {
    lista.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "usuarios"));

    querySnapshot.forEach((docSnap) => {
        const dados = docSnap.data();

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${dados.nome}</strong><br>
            ${dados.email}
            <div class="acoes">
                <button onclick="editar('${docSnap.id}', '${dados.nome}', '${dados.email}')">Editar</button>
                <button onclick="excluir('${docSnap.id}')">Excluir</button>
            </div>
        `;

        lista.appendChild(li);
    });
}

// DELETE
window.excluir = async (id) => {
    await deleteDoc(doc(db, "usuarios", id));
    carregarDados();
};

// UPDATE
window.editar = (id, nome, email) => {
    document.getElementById("nome").value = nome;
    document.getElementById("email").value = email;
    editId = id;
};

// Inicializa
carregarDados();