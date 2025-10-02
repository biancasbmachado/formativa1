const form=document.getElementById("formulario");
const cep=document.getElementById("cep");
const logradouro=document.getElementById("logradouro");
const numero=document.getElementById("numero");
const uf=document.getElementById("uf");

form.addEventListener("submit",function(e) {
    e.preventDefault();
    if (cep.value.trim().length<8){
        alert("O CEP deve possuir 8 números.");
        return;
    }
    if (logradouro.value.trim().length<5){
        alert("O logradouro deve possuir no mínimo 5 caracteres.");
        return;
    }
    numero.value=numero.value.replace(/\D/g, "");
    if(numero.value===""){
        alert("Digite um número válido.");
        return;
    }
    uf.value=uf.value.toUpperCase();
    if (!/^[A-Z]{2}$/.test(uf.value)) {
    alert("A UF deve conter exatamente 2 letras maiúsculas.");
    return;
    }
    console.log("CEP:", cep.value);
    console.log("Logradouro:", logradouro.value);
    console.log("Número:", numero.value);
    console.log("UF:", uf.value);
    alert("Formulário enviado com sucesso!")
});

cep.addEventListener("input",function(e){
    let valor=e.target.value.replace(/\D/g, "");
    valor=valor.replace(/(\d{5})(\d{3})/,"$1-$2");
     e.target.value = valor;
});