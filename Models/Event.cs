using System.ComponentModel.DataAnnotations;

namespace CampusSocialsAPI.Models
{
    public class Event
    {
        [Key]
        public int EventId { get; set; }

        [Required]
        public string EventTitle { get; set; } = string.Empty;

        [Required]
        public string Description { get; set; } = string.Empty;

        [Required]
        public int Price { get; set; }

        [Required]
        public string Location { get; set; } = string.Empty;
    }
}
