import { Injectable } from '@angular/core';

export interface Guest {
  id: string;
  submittedAt: string;
  name: string;
  gender: string;
  dob: string;
  nationality: string;
  phone: string;
  email: string;
  address: string;
  destination: string;
  roomType: string;
  checkin: string;
  checkout: string;
  numGuests: number;
  purpose: string;
  requests: string;
  idNumber: string;
}

@Injectable({ providedIn: 'root' })
export class GuestService {
  private readonly STORAGE_KEY = 'aadishri_guests';

  getGuests(): Guest[] {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  addGuest(guest: Omit<Guest, 'id' | 'submittedAt'>): Guest {
    const newGuest: Guest = {
      ...guest,
      id: 'AAD-' + Date.now().toString(36).toUpperCase().slice(-6),
      submittedAt: new Date().toISOString()
    };
    const all = this.getGuests();
    all.push(newGuest);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(all));
    return newGuest;
  }

  getStats() {
    const guests = this.getGuests();
    const now = new Date();
    return {
      total: guests.length,
      staying: guests.filter(g => new Date(g.checkin) <= now && new Date(g.checkout) >= now).length,
      upcoming: guests.filter(g => new Date(g.checkin) > now).length
    };
  }

  getStatus(checkin: string, checkout: string): { label: string; cls: string } {
    const now = new Date();
    const ci = new Date(checkin);
    const co = new Date(checkout);
    if (now < ci) return { label: 'Upcoming', cls: 'badge-pending' };
    if (now >= ci && now <= co) return { label: 'Checked in', cls: 'badge-checkin' };
    return { label: 'Checked out', cls: 'badge-checkout' };
  }
}
