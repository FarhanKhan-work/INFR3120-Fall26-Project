import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GigService } from '../../services/gig';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-gig-new',
  standalone: false,
  templateUrl: './gig-new.html',
  styleUrl: './gig-new.css'
})
export class GigNew implements OnInit {
  categories = ['Moving & Labour', 'Web & Tech', 'Cleaning', 'Tutoring', 'Delivery', 'Events', 'Other'];
  gig: any = {
    title: '',
    category: '',
    location: '',
    budget: null,
    description: '',
    postedBy: ''
  };
  error = '';
  loading = false;

  constructor(
    private gigService: GigService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user && user.name) {
      this.gig.postedBy = user.name;
    }
  }
  onSubmit(): void {
    this.error = '';
    this.loading = true;

    this.gigService.createGig(this.gig).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/gigs']);
      },
      error: (err: any) => {
        this.loading = false;
        this.error = err.error?.message || 'Could not post gig. Make sure all fields are filled.';
      }
    });
  }
}