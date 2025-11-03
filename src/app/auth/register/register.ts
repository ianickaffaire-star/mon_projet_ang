import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register implements OnInit {
  form!: FormGroup;
  passwordMismatch = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    });
  }

  onSubmit() {
    const { password, confirmPassword } = this.form.value;
    this.passwordMismatch = password !== confirmPassword;

    if (this.form.valid && !this.passwordMismatch) {
      console.log('✅ Inscription envoyée :', this.form.value);
      // plus tard : envoi au service API d’inscription
    } else {
      console.log('❌ Erreur dans le formulaire');
    }
  }
}
