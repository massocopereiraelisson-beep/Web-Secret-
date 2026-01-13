alert("Boas vindas ao Site Secreto");

let secreto = Number(prompt("Para acessar, digite a senha"));

if (secreto === 20) {
    alert("Acesso concedido!");

    document.body.innerHTML = `
        <h1>Bem-vindo ao Site Secreto</h1>
        <p>Você conseguiu acessar a área restrita.</p>
    `;
} else {
    alert("Acesso negado!");
}
