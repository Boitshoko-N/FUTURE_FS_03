using Microsoft.AspNetCore.Mvc;
using CampusSocialsAPI.Models;
using CampusSocialsAPI.Repositories;

namespace CampusSocialsAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EventsController : ControllerBase
    {
        private readonly IEventsRepository _eventsRepository;

        public EventsController(IEventsRepository eventsRepository)
        {
            _eventsRepository = eventsRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Event>>> GetAllEvents()
        {
            var events = await _eventsRepository.GetAllEvents();
            return Ok(events);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Event>> GetEventById(int id)
        {
            var eventItem = await _eventsRepository.GetEventById(id);
            if (eventItem == null) return NotFound();
            return Ok(eventItem);
        }

        [HttpPost]
        public async Task<ActionResult<Event>> CreateEvent(Event newEvent)
        {
            var createdEvent = await _eventsRepository.CreateEvent(newEvent);
            return CreatedAtAction(nameof(GetEventById), new { id = createdEvent.EventId }, createdEvent);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<Event>> UpdateEvent(int id, Event updatedEvent)
        {
            var eventToUpdate = await _eventsRepository.UpdateEvent(id, updatedEvent);
            if (eventToUpdate == null) return NotFound();
            return Ok(eventToUpdate);

        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteEvent(int id)
        {
            var isDeleted = await _eventsRepository.DeleteEvent(id);
            if (!isDeleted) return NotFound();
            return NoContent();
        }
    }
}
