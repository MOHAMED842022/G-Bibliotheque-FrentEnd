import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { GestionLivreService } from '../../../services/Smed/Livre/gestion-livre.service';
import { Router } from '@angular/router';
import { AdminSideBareComponent } from '../../admin-side-bare/admin-side-bare.component';

@Component({
  selector: 'app-add-livre',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, AdminSideBareComponent],
  templateUrl: './add-livre.component.html',
  styleUrl: './add-livre.component.css',
})
export class AddLivreComponent {
  livreForm: FormGroup;
  isSubmitting: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private livreService: GestionLivreService,
    private routes: Router,
    private fb: FormBuilder
  ) {
    this.livreForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(3)]],
      auteur: ['', [Validators.required, Validators.minLength(3)]],
      genre: ['', Validators.required],
      datePublication: ['', Validators.required],
      isbn: ['', [Validators.required, Validators.pattern('[0-9]{10,13}')]],
      disponible: [true],
    });
  }
  onSubmit(): void {
    if (this.livreForm.valid) {
      this.isSubmitting = true; // Activer l'indicateur d'envoi

      this.livreService.addLivre(this.livreForm.value).subscribe({
        next: (response) => {
          this.isSubmitting = false;
          this.successMessage = 'Livre ajouté avec succès!';
          this.livreForm.reset();
          this.errorMessage = '';

          // Rediriger après un délai de 2 secondes
          setTimeout(() => this.routes.navigate(['/livres']), 2000);
          console.log('Livre ajouté :', response); // Log pour débogage
        },
        error: (error) => {
          this.isSubmitting = false;
          this.errorMessage = 'Erreur lors de l’ajout du livre.';
          this.successMessage = '';
          console.error('Erreur lors de l’ajout du livre :', error); // Log pour débogage
        },
      });
    } else {
      this.errorMessage = 'Veuillez remplir tous les champs correctement.';
    }
  }
  // anuller ajoute
  cancelAdd() {
    this.routes.navigate(['list-livre']);
  }
  // onSubmit() {
  //   if (this.livreForm.valid) {
  //     this.isSubmitting = true;
  //     this.livreService.addLivre(this.livreForm.value).subscribe(
  //       (response) => {
  //         this.isSubmitting = false;
  //         this.successMessage = 'Livre ajouté avec succès!';
  //         this.livreForm.reset();
  //         this.errorMessage = '';
  //       },
  //       (error) => {
  //         this.isSubmitting = false;
  //         this.errorMessage = 'Erreur lors de l’ajout du livre.';
  //         this.successMessage = '';
  //       }
  //     );
  //   }
  // }
}
