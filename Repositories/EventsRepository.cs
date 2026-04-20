using Microsoft.EntityFrameworkCore;
using CampusSocialsAPI.Data;
using CampusSocialsAPI.Models;
using CampusSocialsAPI.Repositories;

namespace CampusSocialsAPI.Repositories
{
    public class EventsRepository : IEventsRepository
    {
        private readonly AppDbContext _context;
        public EventsRepository(AppDbContext context)
        {
            _context = context;
        }
        public async Task<IEnumerable<Event>> GetAllEvents()
        {
            return await _context.Events.ToListAsync();
        }
        public async Task<Event?> GetEventById(int id)
        {
            return await _context.Events.FindAsync(id);
        }
        public async Task<Event> CreateEvent(Event newEvent)
        {
            _context.Events.Add(newEvent);
            await _context.SaveChangesAsync();
            return newEvent;
        }
        public async Task<Event?> UpdateEvent(int id, Event updatedEvent)
        {
            var existingEvent = await _context.Events.FindAsync(id);
            if (existingEvent == null) return null;
            existingEvent.EventTitle = updatedEvent.EventTitle;
            existingEvent.Description = updatedEvent.Description;
            existingEvent.Price = updatedEvent.Price;
            existingEvent.Location = updatedEvent.Location;
            await _context.SaveChangesAsync();
            return existingEvent;
        }

        public async Task<bool> DeleteEvent(int id)
        {
            var eventToDelete = await _context.Events.FindAsync(id);
            if (eventToDelete == null) return false;
            _context.Events.Remove(eventToDelete);
            await _context.SaveChangesAsync();
            return true;
        }

    }
}
