import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { MatCardModule} from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { EventsData } from '../../services/events-data';
import { Event } from '../event-model';

@Component({
  selector: 'app-events-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule],
  providers: [EventsData],
  templateUrl: './events-list.html',
  styleUrls: ['./events-list.css'],
})
export class EventsList implements OnInit {

  events: Event[] = [];
  
  constructor(
    private eventserv: EventsData,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadEvents();
    
  }

loadEvents(): void {
  console.log('Loading events...');
  this.eventserv.getAllEvents().subscribe({next: (data) => 
    {
      console.log('Events received:', data);
      this.events=data.sort((a, b) => b.eventId - a.eventId);
      this.cdr.detectChanges();
      console.log('Events after assignment:', this.events);
    },
    error:(err) => console.error('Error fetching events:', err)
    });
}

  editEvent(id: number) {
    console.log('ID passed:', id);
    this.router.navigate(['/edit-event', id]);
  }

  deleteEvent(id: number) {
    const confirmDelete = confirm('Are you sure you want to delete this event?');

    if (confirmDelete) {
      this.eventserv.deleteEvent(id).subscribe({
        next: () => {
          console.log('Deleted successfully');
          this.loadEvents(); // refresh list
        },
        error: (err) => console.error(err)
      });
    }
  }
}