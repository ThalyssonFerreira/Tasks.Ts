type Usuario = {
    id: number;
    nome: string;
    email: string;
    ativo: boolean;
  };
  
  // Partial → todos os campos opcionais
  type UsuarioParcial = Partial<Usuario>;
  
  // Pick → pega só alguns campos
  type UsuarioResumo = Pick<Usuario, "id" | "nome">;
  
  // Omit → remove campos
  type UsuarioSemAtivo = Omit<Usuario, "ativo">;
  
  // Record → objeto com chave string e valor Usuario
  const usuarios: Record<string, Usuario> = {
    "1": { id: 1, nome: "Ana", email: "ana@email.com", ativo: true },
    "2": { id: 2, nome: "João", email: "joao@email.com", ativo: false }
  };
  
  console.log(usuarios);
  