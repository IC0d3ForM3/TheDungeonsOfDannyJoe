import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../service/user.service';

@Component({
  selector: 'tdodj-create-account',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-account.component.html',
  styleUrls: ['./create-account.component.css']
})
export class CreateAccountComponent {
  form: FormGroup;
  error: string | null = null;
  success: string | null = null;
  loading = false;
  toastMessage: string | null = null;
  toastType: 'success' | 'error' = 'success';

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), this.strongPassword]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatch });
  }

  strongPassword(control: any) {
    const value = control.value || '';
    // At least 1 uppercase, 1 lowercase, 1 number, 1 special char, min 8 chars
    const strong = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/.test(value);
    return strong ? null : { weakPassword: true };
  }

  passwordsMatch(group: FormGroup) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { passwordsMismatch: true };
  }


  async submit() {
    this.error = null;
    this.success = null;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    try {
      await this.userService.createUser({
        firstName: this.form.value.firstName,
        lastName: this.form.value.lastName,
        username: this.form.value.username,
        email: this.form.value.email,
        password: this.form.value.password
      });
      // Auto-login after account creation
      await this.userService.login(this.form.value.username, this.form.value.password);
      this.form.reset();
      this.showPopup('Account created! You are now logged in. Please check your email to activate your account.');
    } catch (err: any) {
      if (err.message && (err.message.includes('Username is already in use') || err.message.includes('Email is already in use'))) {
        this.showPopup(err.message);
        this.form.reset();
      } else {
        this.error = err.message || 'Failed to create account.';
      }
    } finally {
      this.loading = false;
    }
  }

  showPopup(message: string, type: 'success' | 'error' = 'success') {
    this.toastMessage = message;
    this.toastType = type;
    setTimeout(() => this.toastMessage = null, 4000);
  }

  showToast(message: string) {
    // Simple toast using alert for now; replace with Angular Material or other lib as needed
    alert(message);
  }
}
