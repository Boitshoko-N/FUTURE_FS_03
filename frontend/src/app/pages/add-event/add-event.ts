import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Event } from '../event-model';
import { EventsData } from '../../services/events-data';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-add-event',
  imports: [FormsModule, CommonModule, RouterModule],
  providers: [EventsData],
  templateUrl: './add-event.html',
  styleUrl: './add-event.css',
})
export class AddEvent {

  newEvent: Event = {
    eventId: 0,
    eventTitle: '',
    description: '',
    location: '',
    price: 0
  }

  constructor(private eventserv: EventsData, private router: Router) {}

  addEvent(): void {
    this.eventserv.createEvent(this.newEvent).subscribe({
      next: () => {
        console.log('Event added successfully');
        this.router.navigate(['/events-list']); // go back to list
      },
      error: (err) => {
        console.error('Error adding event:', err);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/events-list']);
  }

 
}
