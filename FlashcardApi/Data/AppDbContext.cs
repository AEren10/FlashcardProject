using Microsoft.EntityFrameworkCore;
using FlashcardApi.Models;

namespace FlashcardApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        
        public DbSet<User> Users => Set<User>();
        public DbSet<List> Lists => Set<List>();
        public DbSet<Word> Words => Set<Word>();
        
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            // User -> Lists relationship
            modelBuilder.Entity<List>()
                .HasOne(l => l.User)
                .WithMany(u => u.Lists)
                .HasForeignKey(l => l.UserId)
                .OnDelete(DeleteBehavior.Cascade);
            
            // List -> Words relationship
            modelBuilder.Entity<Word>()
                .HasOne(w => w.List)
                .WithMany(l => l.Words)
                .HasForeignKey(w => w.ListId)
                .OnDelete(DeleteBehavior.Cascade);
            
            // Indexes for performance
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();
                
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Username)
                .IsUnique();
        }
    }
}
