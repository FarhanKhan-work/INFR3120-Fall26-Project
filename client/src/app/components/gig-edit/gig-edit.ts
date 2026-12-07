import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GigService } from '../../services/gig';

@Component({
  selector: 'app-gig-edit',
  standalone: false,
  templateUrl: './gig-edit.html',
  styleUrl: './gig-edit.css'
})
export class GigEdit implements OnInit {
  categories = ['Moving & Labour', 'Web & Tech', 'Cleaning', 'Tutoring', 'Delivery', 'Events', 'Other'];
  gigId = '';
  gig: any = {
    title: '',
    category: '',
    location: '',
    budget: 0,
    description: '',
    postedBy: ''
  };
  loading = true;
  saving = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gigService: GigService
  ) {}

  ngOnInit(): void {
    this.gigId = this.route.snapshot.paramMap.get('id') || '';
    if (this.gigId) {
      this.gigService.getGig(this.gigId).subscribe({
        next: (data: any) => {
          this.gig = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Could not load gig.';
          this.loading = false;
        }
      });
    }
  }

  onSubmit(): void {
    this.error = '';
    this.saving = true;
    this.gigService.updateGig(this.gigId, this.gig).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/gigs', this.gigId]);
      },
      error: (err: any) => {
        this.saving = false;
        this.error = err.error?.message || 'Could not update gig.';
      }
    });
  }
}