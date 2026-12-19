import { Component, OnInit, output, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { ApiResponse } from '../api-response';
import { InitialsPipe } from '../initials.pipe';
import { UserProfile } from './user-profile';

@Component({
  imports: [UpperCasePipe, InitialsPipe],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User implements OnInit {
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
  protected readonly ready = signal(false);
  readonly selected = output<string>();

  ngOnInit(): void {
    this.ready.set(true);
  }

  protected select(): void {
    this.selected.emit(this.response().data.name);
  }
}
