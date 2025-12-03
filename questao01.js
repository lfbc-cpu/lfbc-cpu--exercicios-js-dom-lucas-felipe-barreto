function inserirTitulo() {
    const inputElemento = document.getElementById('txt-titulo');
    const tituloElemento = document.getElementById('titulo');
    const valorDigitado = inputElemento.value;
    
    tituloElemento.innerText = valorDigitado;
    tituloElemento.style.color = 'blue';
}