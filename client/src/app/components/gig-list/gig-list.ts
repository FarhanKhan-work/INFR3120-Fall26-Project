import { Component, OnInit } from '@angular/core';
import { GigService } from '../../services/gig';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-gig-list',
  standalone: false,
  templateUrl: './gig-list.html',
  styleUrl: './gig-list.css'
})
export class GigList implements OnInit {
  gigs: any[] = [];
  searchText = '';
  selectedCategory = 'All';
  categories = ['All', 'Moving & Labour', 'Web & Tech', 'Cleaning', 'Tutoring', 'Delivery', 'Events', 'Other'];
  loading = true;
  error = '';
  constructor(private gigService: GigService, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadGigs();
  }

  // filter gigs by category and search keyword
  get filteredGigs(): any[] {
    return this.gigs.filter(gig => {
      const matchesCategory = this.selectedCategory === 'All' || gig.category === this.selectedCategory;
      const query = this.searchText.trim().toLowerCase();
      const matchesSearch = !query ||
        gig.title.toLowerCase().includes(query) ||
        gig.location.toLowerCase().includes(query) ||
        gig.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }

  loadGigs(): void {
    this.loading = true;
    this.gigService.getGigs().subscribe({
      next: (data: any[]) => {
        this.gigs = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load gigs from server.';
        this.loading = false;
      }
    });
  }

  deleteGig(id: string): void {
    if (!confirm('Are you sure you want to delete this gig?')) {
      return;
    }
    this.gigService.deleteGig(id).subscribe({
      next: () => {
        this.gigs = this.gigs.filter(g => g._id !== id);
      },
      error: (err: any) => {
        this.error = err.error?.message || 'Could not delete gig.';
      }
    });
  }
}