import { Component, signal } from '@angular/core';
import { ApiResponse } from '../api-response';
import { UserProfile } from './user-profile';

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {
  protected readonly response = signal<ApiResponse<UserProfile>>({
    data: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      age: 30,
    },
    success: true,
    message: 'User loaded',
  });

  protected readonly skills = ['Angular', 'TypeScript', 'RxJS'];
}
