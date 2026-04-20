import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Event } from '../event-model';
import { EventsData } from '../../services/events-data';

@Component({
  selector: 'app-edit-event',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  providers: [EventsData],
  templateUrl: './edit-event.html',
  styleUrl: './edit-event.css',
})

export class EditEvent implements OnInit {

  eventId!: number;

  event: Event = {
    eventId: 0,
    eventTitle: '',
    description: '',
    location: '',
    price: 0
  };

  constructor(
    private route: ActivatedRoute,
    private eventserv: EventsData,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    this.eventId = Number(this.route.snapshot.paramMap.get('id'));
    
    this.eventserv.getEventById(this.eventId).subscribe({
      next: (data) => {
        console.log('Fetched event:', data);
        this.event = data
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  updateEvent(): void {
    this.eventserv.updateEvent(this.eventId, this.event).subscribe({
      next: () => {
        console.log('Updated successfully');
        this.router.navigate(['/events-list']);
      },
      error: (err) => console.error(err)
    });
  }

  cancel(): void {
    this.router.navigate(['/events-list']);
  }

}
