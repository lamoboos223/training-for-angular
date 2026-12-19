import { Component, signal } from '@angular/core';
import { UserProfile } from './user-profile';

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {
  protected readonly profile = signal<UserProfile>({
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 30,
  });
}
