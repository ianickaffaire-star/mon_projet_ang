import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import UIkit from 'uikit'; // ✅ pour les notifications UIkit

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  form!: FormGroup;
  isLoading = false; // pour le bouton / spinner
  errorMessage = '';

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    // 🧠 Redirige vers /articles si déjà connecté
    const token = localStorage.getItem('token');
    if (token) {
      this.router.navigate(['/articles']);
      return;
    }

    // 🧩 Initialisation du formulaire
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  // 🔐 Soumission du formulaire
  onSubmit() {
    if (this.form.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs correctement.';
      UIkit.notification({ message: this.errorMessage, status: 'danger', pos: 'top-center' });
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // 💡 Simulation d’une requête backend (à remplacer plus tard par un vrai service HTTP)
    setTimeout(() => {
      const { email, password } = this.form.value;

      if (email === 'admin@example.com' && password === '123456') {
        // 🔑 Authentification réussie : on stocke un faux token
        localStorage.setItem('token', 'fake-jwt-token');
        UIkit.notification({ message: 'Connexion réussie 🎉', status: 'success', pos: 'top-center' });

        // Redirection vers /articles
        this.router.navigate(['/articles']);
      } else {
        this.errorMessage = 'Email ou mot de passe incorrect.';
        UIkit.notification({ message: this.errorMessage, status: 'danger', pos: 'top-center' });
      }

      this.isLoading = false;
    }, 1000);
  }
}
