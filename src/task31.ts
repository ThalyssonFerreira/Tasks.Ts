function processoComErro(): Promise<string> {
    return new Promise((resolve, reject) => {
      const sucesso = Math.random() > 0.5; // 50% de chance
      setTimeout(() => {
        if (sucesso) {
          resolve("✅ Deu certo!");
        } else {
          reject("❌ Ocorreu um erro!");
        }
      }, 1500);
    });
  }
  
  async function rodarProcesso() {
    try {
      const resultado = await processoComErro();
      console.log(resultado);
    } catch (erro) {
      console.error("Erro capturado:", erro);
    }
  }
  
  rodarProcesso();
  