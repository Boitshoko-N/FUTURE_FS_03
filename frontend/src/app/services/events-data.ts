import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Event } from '../pages/event-model';

@Injectable({
  providedIn: 'root',
})
export class EventsData {
  
  private apiUrl='https://localhost:7153/api/Events';

  constructor(private http:HttpClient) { }

getAllEvents():Observable<Event[]>
{
  return this.http.get<Event[]>(this.apiUrl);
}

createEvent(event: Event): Observable<Event> {
  return this.http.post<Event>(this.apiUrl, event);
}

deleteEvent(id: number): Observable<void>
{
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}

updateEvent(id: number, event: Event): Observable<Event> 
{
  return this.http.put<Event>(`${this.apiUrl}/${id}`, event);
}

getEventById(id: number): Observable<Event> 
{
  return this.http.get<Event>(`${this.apiUrl}/${id}`);
}

}
