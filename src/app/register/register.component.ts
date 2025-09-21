import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common'; // For NgIf

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registrationData = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  onSubmit(form: NgForm) {
    if (form.valid && this.registrationData.password === this.registrationData.confirmPassword) {
      console.log('Registration Data:', this.registrationData);
      alert('Registration successful! (Check console for data)');
      // In a real app, you'd send this data to a backend API
      form.resetForm();
    } else if (this.registrationData.password !== this.registrationData.confirmPassword) {
      alert('Passwords do not match!');
    } else {
      alert('Please fill out all required fields correctly.');
    }
  }
}
