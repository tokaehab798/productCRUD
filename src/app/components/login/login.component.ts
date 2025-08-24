
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IftaLabelModule } from 'primeng/iftalabel';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Login } from '../../interfaces/login';

@Component({
  selector: 'app-login',
  imports: [InputTextModule, FormsModule, IftaLabelModule, ToastModule, ButtonModule, PasswordModule, ReactiveFormsModule, ButtonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  providers: [MessageService]
})
export class LoginComponent {
  constructor(private messageService: MessageService, private router: Router ,private LoginAuth: AuthService) {
    this.initFormcontrol()
    this.initFormGroup()
  }
  userLogin!: FormGroup
  username!: FormControl
  password!: FormControl

  initFormcontrol() {

    this.username = new FormControl('', [Validators.required])
    this.password = new FormControl('', [Validators.required])
  }
  initFormGroup() {
    this.userLogin = new FormGroup({
      username: this.username,
      password: this.password
    })
  }
  submit() {
    if (this.userLogin.valid) {
      this.login(this.userLogin.value)
    }

    this.userLogin.reset()
  }
  show(severity: string, summary: string, detail: string) {
    this.messageService.add({ severity: severity, summary: summary, detail: detail });
  }
  login(data: Login): void {

    this.LoginAuth.PostLogin(data).subscribe({
      next: (response) => {
        if (response && response.token && !response.error) {
          console.log(response);
          this.show('success', 'success', 'Login successful');
          sessionStorage.setItem('token', response.token);
          this.router.navigate(['home']);
        } else {
          this.show('error', 'error', 'Username or password incorrect');
        }
      },
      error: (err) => {
        console.log(err);
        this.show('error', 'error', 'Login failure');
      }
    });

  }

}

