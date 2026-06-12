import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { GuestService, Guest } from '../services/guest.service';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.scss']
})
export class AdminPanelComponent {
  private guestService = inject(GuestService);
  private fb = inject(FormBuilder);

  isLoggedIn = signal(false);
  loginError = signal(false);
  searchTerm = signal('');
  filterStatus = signal('all');

  loginForm = this.fb.group({
    userId: ['', Validators.required],
    password: ['', Validators.required]
  });

  guests = computed(() => {
    const all = [...this.guestService.getGuests()].reverse();
    const term = this.searchTerm().toLowerCase();
    const status = this.filterStatus();
    return all.filter(g => {
      const matchSearch = !term ||
        g.name.toLowerCase().includes(term) ||
        g.destination.toLowerCase().includes(term) ||
        g.phone.includes(term) ||
        g.id.toLowerCase().includes(term);
      const s = this.guestService.getStatus(g.checkin, g.checkout).label;
      const matchStatus = status === 'all' || s.toLowerCase().replace(' ', '-') === status;
      return matchSearch && matchStatus;
    });
  });

  stats = computed(() => this.guestService.getStats());

  onLogin() {
    const { userId, password } = this.loginForm.value;
    if (userId === 'admmin' && password === '123456789') {
      this.isLoggedIn.set(true);
      this.loginError.set(false);
    } else {
      this.loginError.set(true);
    }
  }

  logout() { this.isLoggedIn.set(false); this.loginForm.reset(); }

  getStatus(g: Guest) { return this.guestService.getStatus(g.checkin, g.checkout); }

  fmtDate(d: string) {
    if (!d) return '—';
    const [y, m, dd] = d.split('-');
    return `${dd}/${m}/${y}`;
  }

  fmtDT(iso: string) {
    if (!iso) return '—';
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  onSearch(e: Event) { this.searchTerm.set((e.target as HTMLInputElement).value); }
  onFilter(e: Event) { this.filterStatus.set((e.target as HTMLSelectElement).value); }
}
