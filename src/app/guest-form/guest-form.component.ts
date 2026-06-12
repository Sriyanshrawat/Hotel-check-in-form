import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl
} from '@angular/forms';
import { GuestService } from '../services/guest.service';

function checkinBeforeCheckout(group: AbstractControl) {
  const ci = group.get('checkin')?.value;
  const co = group.get('checkout')?.value;
  if (ci && co && co <= ci) return { checkoutBeforeCheckin: true };
  return null;
}

@Component({
  selector: 'app-guest-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './guest-form.component.html',
  styleUrls: ['./guest-form.component.scss']
})
export class GuestFormComponent {
  private fb = inject(FormBuilder);
  private guestService = inject(GuestService);

  successId = '';
  submitted = false;

  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    gender: [''],
    dob: [''],
    nationality: [''],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d\s\-()]{7,15}$/)]],
    email: ['', [Validators.required, Validators.email]],
    address: [''],
    destination: ['', Validators.required],
    roomType: [''],
    checkin: ['', Validators.required],
    checkout: ['', Validators.required],
    numGuests: [1, [Validators.min(1), Validators.max(20)]],
    purpose: [''],
    requests: [''],
    idNumber: ['']
  }, { validators: checkinBeforeCheckout });

  get f() { return this.form.controls; }

  get dateError() {
    return this.form.hasError('checkoutBeforeCheckin') &&
      this.f['checkin'].touched && this.f['checkout'].touched;
  }

  today(): string {
    return new Date().toISOString().split('T')[0];
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) return;
    const g = this.guestService.addGuest(this.form.value);
    this.successId = g.id;
    this.form.reset({ numGuests: 1 });
    this.submitted = false;
    setTimeout(() => this.successId = '', 7000);
  }
}
