using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FlashcardApi.Models
{
    // User Model - Kullanıcılar
    public class User
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(50)]
        public string Username { get; set; } = string.Empty;
        
        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;
        
        [Required]
        public string PasswordHash { get; set; } = string.Empty;
        
        // Navigation Properties
        public virtual ICollection<List> Lists { get; set; } = new List<List>();
    }

    // List Model - Flashcard Listeleri (senin verdiğin yapıya uygun)
    public class List
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Title { get; set; } = string.Empty;
        
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        
        public string? ImageUrl { get; set; }
        
        [StringLength(10)]
        public string Level { get; set; } = "A1"; // A1, A2, B1, B2
        
        // Foreign Key
        public int UserId { get; set; }
        
        // Navigation Properties
        [ForeignKey("UserId")]
        public virtual User User { get; set; } = null!;
        
        public virtual ICollection<Word> Words { get; set; } = new List<Word>();
    }

    // Word Model - Tek tek kelimeler (senin verdiğin yapıya uygun)
    public class Word
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Word1 { get; set; } = string.Empty; // "Word" reserved keyword olduğu için Word1
        
        [Required]
        [StringLength(500)]
        public string Meaning { get; set; } = string.Empty;
        
        [StringLength(1000)]
        public string? Example { get; set; }
        
        public string? ImageUrl { get; set; }
        
        // Foreign Key
        public int ListId { get; set; }
        
        // Navigation Property
        [ForeignKey("ListId")]
        public virtual List List { get; set; } = null!;
    }

    // DTO Models for API requests/responses
    public class LoginRequest
    {
        [Required]
        public string Email { get; set; } = string.Empty;
        
        [Required]
        public string Password { get; set; } = string.Empty;
    }

    public class RegisterRequest
    {
        [Required]
        [StringLength(50)]
        public string Username { get; set; } = string.Empty;
        
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
        
        [Required]
        [MinLength(6)]
        public string Password { get; set; } = string.Empty;
    }

    public class AuthResponse
    {
        public string Token { get; set; } = string.Empty;
        public UserDto User { get; set; } = null!;
    }

    public class UserDto
    {
        public int Id { get; set; }
        public string Username { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
    }

    public class ListDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public string Level { get; set; } = string.Empty;
        public int WordCount { get; set; }
        public string Author { get; set; } = string.Empty;
    }

    public class WordDto
    {
        public int Id { get; set; }
        public string Word { get; set; } = string.Empty;
        public string Meaning { get; set; } = string.Empty;
        public string? Example { get; set; }
        public string? ImageUrl { get; set; }
    }
}
