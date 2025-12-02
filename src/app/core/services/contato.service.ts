import { Injectable } from '@angular/core';

export interface Contato {
  nome: string;
  sobrenome: string;
  email: string;
  cpf: string;
  telefone: string;
  contato: string;
  promocoes: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ContatoService {

  constructor() { }
  
  enviar(contato: Contato) {
    console.log("📩 Dados enviados:", contato);
    return true;
  }
}
