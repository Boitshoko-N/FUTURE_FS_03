import { Routes } from '@angular/router';
import { EventsList } from './pages/events-list/events-list';
import { AddEvent } from './pages/add-event/add-event';
import { EditEvent } from './pages/edit-event/edit-event';

export const routes: Routes = [
    { path: '', redirectTo: 'events-list', pathMatch: 'full' },
    {path: 'events-list', component:EventsList},
    {path: 'add-event', component:AddEvent},
    {path: 'edit-event/:id',component: EditEvent}
    
    
];
