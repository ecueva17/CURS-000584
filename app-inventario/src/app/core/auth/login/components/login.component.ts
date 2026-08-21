import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../services/login.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginRequestDto } from '../models/login.request.dto';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
private fb = inject(FormBuilder);
  private router=inject(Router)
  private readonly loginService = inject(LoginService);

  loginForm: FormGroup = this.fb.group({
    username: ['', [Validators.required, Validators.email]], // Validación de correo requerida
    password: ['', [Validators.required, Validators.minLength(4)]] // Mínimo 4 caracteres
  });

  login() {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched(); // Fuerza a mostrar los errores visuales en el HTML
      return;
    }

    const credentials: LoginRequestDto = this.loginForm.value;

    this.loginService.login(credentials).subscribe({
      next: (res) => {
        console.log('¡Inicio de sesión correcto!');
        localStorage.setItem('jwt_token', res.token);
        this.router.navigate(['/modules']);
      },
      error(err) {console.error(err)},
      complete() {},
    });

  }
}
