using System.ComponentModel.DataAnnotations;

namespace Milestone3.Models
{
    public class GameSettingsModel
    {
        [Required]
        public int Size { get; set; }

        [Required]
        public string DifficultySelection { get; set; }
    }
}
