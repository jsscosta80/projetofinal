import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Contato, ContatoService } from '../../core/services/contato.service';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.component.html',
  styleUrls: ['./contato.component.css'],
  imports: [FormsModule]
})
export class ContatoComponent {

  termoAceito = false;

  constructor(private contato: ContatoService) { }

  enviar(form: any) {
    if (!this.termoAceito) {
      alert("Você precisa aceitar os termos de uso.");
      return;
    }

    const dados: Contato = {
      nome: form.value.nome,
      sobrenome: form.value.sobrenome,
      email: form.value.email,
      cpf: form.value.cpf,
      telefone: form.value.telefone,
      contato: form.value.contato,
      promocoes: form.value.promocoes
    };

    this.contato.enviar(dados);
    alert(`Obrigado Sr(a) ${dados.nome}, seus dados foram enviados com sucesso.`);
    form.reset();
    this.termoAceito = false;
  }
}




