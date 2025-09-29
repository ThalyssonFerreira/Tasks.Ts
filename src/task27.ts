enum DiaDaSemana {
    Segunda,
    Terca,
    Quarta,
    Quinta,
    Sexta,
    Sabado,
    Domingo
  }
  
  function mensagemDoDia(dia: DiaDaSemana): void {
    if (dia === DiaDaSemana.Sabado || dia === DiaDaSemana.Domingo) {
      console.log("É fim de semana! 🎉");
    } else {
      console.log("Dia útil, bora estudar TS! 💻");
    }
  }
  
  mensagemDoDia(DiaDaSemana.Sexta);
  mensagemDoDia(DiaDaSemana.Domingo);
  