import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AdminSideBareComponent } from '../../admin/admin-side-bare/admin-side-bare.component';
import { AuthService } from '../../services/User/auth.service';
import { UserListService } from '../../services/User/user-list.service';
import { HttpClientModule } from '@angular/common/http';
import { UtilisateurDTO } from '../../models/User/user.model';
import { UserDTO } from '../../models/User/UserDTO';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, // Pour les formulaires réactifs
    RouterModule, // Pour la navigation
    HttpClientModule, // Pour les requêtes HTTP
  ],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css',
})
export class EditUserComponent implements OnInit {
  editUserForm!: FormGroup;
  userId!: number;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserListService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Récupération de l'ID utilisateur
    this.userId = +this.route.snapshot.paramMap.get('id')!;
    this.initForm();
    this.loadUserData();
  }

  // Initialisation du formulaire
  initForm(): void {
    this.editUserForm = this.fb.group({
      id: [{ value: '', disabled: true }],
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      userName: ['', [Validators.required, Validators.minLength(3)]],

      motDePasse: [''],
      role: ['', Validators.required],
      penalite: [0, [Validators.required, Validators.min(0)]],
    });
  }

  // Charger les données de l'utilisateur
  loadUserData(): void {
    this.userService.getUserById(this.userId).subscribe({
      next: (user: UserDTO) => {
        this.editUserForm.patchValue(user);
      },
      error: (err) => {
        this.errorMessage = 'Unable to load user data.';
        console.error(err);
      },
    });
  }

  // Soumettre le formulaire
  onSubmit(): void {
    if (this.editUserForm.invalid) {
      return;
    }

    const updatedUser: UserDTO = {
      ...this.editUserForm.getRawValue(),
      id: this.userId, // Remettre l'ID utilisateur (il est désactivé dans le formulaire)
    };

    this.userService.updateUser(this.userId, updatedUser).subscribe({
      next: (updatedUser) => {
        this.successMessage = 'User updated successfully!';
        setTimeout(() => this.router.navigate(['listUser']), 2000);
        console.error('UserUpdate :', updatedUser);
      },
      error: (err) => {
        this.errorMessage = 'Failed to update user.';
        console.error(err);
      },
    });
  }

  // Retourner à la liste des utilisateurs
  goBack(): void {
    this.router.navigate(['listUser']);
  }
}
