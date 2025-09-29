function imprimir(valor: string | number): void {
    if (typeof valor === "string") {
        console.log("Texto em maiúsculo:", valor.toUpperCase());
      } else {
        console.log("Número ao quadrado:", valor * valor);
      }
}
imprimir("thalyson");
imprimir(7);
  