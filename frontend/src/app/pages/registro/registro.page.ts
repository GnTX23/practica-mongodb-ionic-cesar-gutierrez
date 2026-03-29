import { Component, OnInit } from '@angular/core';
import { ToastController, LoadingController } from '@ionic/angular';
import { PersonaService } from '../../services/persona.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false
})
export class RegistroPage implements OnInit {

  persona = {
    nombre: '',
    apellido: '',
    edad: null,
    correo: '',
    telefono: '',
    ciudad: ''
  };

  personas: any[] = [];
  cargando = false;

  constructor(
    private personaService: PersonaService,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) { }

  ngOnInit() {
    this.cargarPersonas();
  }

  cargarPersonas() {
    this.personaService.getPersonas().subscribe({
      next: (data) => { this.personas = data; },
      error: (err) => { console.error('Error al cargar:', err); }
    });
  }

  async guardar() {
    this.cargando = true;
    this.personaService.guardarPersona(this.persona).subscribe({
      next: async (res) => {
        this.cargando = false;
        await this.mostrarToast('Persona guardada exitosamente', 'success');
        this.limpiarFormulario();
        this.cargarPersonas();
      },
      error: async (err) => {
        this.cargando = false;
        await this.mostrarToast('Error al guardar. Revisa la conexión.', 'danger');
        console.error(err);
      }
    });
  }

  limpiarFormulario() {
    this.persona = {
      nombre: '', apellido: '', edad: null,
      correo: '', telefono: '', ciudad: ''
    };
  }

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 3000,
      color: color,
      position: 'top'
    });
    await toast.present();
  }
}