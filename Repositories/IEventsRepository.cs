
using CampusSocialsAPI.Models;

namespace CampusSocialsAPI.Repositories
{
    public interface IEventsRepository
    {
        Task<IEnumerable<Event>> GetAllEvents();
        Task<Event?> GetEventById(int id);
        Task<Event> CreateEvent(Event newEvent);
        Task<Event?> UpdateEvent(int id, Event updatedEvent);
        Task<bool> DeleteEvent(int id);
    }
}
