import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GigService } from '../../services/gig';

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
    private gigService: GigService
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
}