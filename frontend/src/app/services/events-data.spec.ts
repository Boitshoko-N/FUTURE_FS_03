import { TestBed } from '@angular/core/testing';

import { EventsData } from './events-data';

describe('EventsData', () => {
  let service: EventsData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventsData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
