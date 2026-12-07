import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GigService } from '../../services/gig';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-gig-detail',
  standalone: false,
  templateUrl: './gig-detail.html',
  styleUrl: './gig-detail.css'
})
export class GigDetail implements OnInit {
  gig: any = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gigService: GigService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.gigService.getGig(id).subscribe({
        next: (data: any) => {
          this.gig = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Gig not found.';
          this.loading = false;
        }
      });
    }
  }

  deleteGig(): void {
    if (!this.gig || !confirm('Are you sure you want to delete this gig?')) {
      return;
    }

    this.gigService.deleteGig(this.gig._id).subscribe({
      next: () => {
        this.router.navigate(['/gigs']);
      },
      error: (err: any) => {
        this.error = err.error?.message || 'Could not delete gig.';
      }
    });
  }
}