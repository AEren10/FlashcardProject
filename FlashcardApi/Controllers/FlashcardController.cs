using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FlashcardApi.Data;
using FlashcardApi.Models;

namespace FlashcardApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ListsController : ControllerBase
    {
        private readonly AppDbContext _context;
        public ListsController(AppDbContext context) => _context = context;

        // GET: api/lists/ping - Connection test endpoint
        [HttpGet("ping")]
        public IActionResult Ping()
        {
            return Ok(new { 
                message = "API is running! 🚀", 
                timestamp = DateTime.Now,
                environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT")
            });
        }

        // GET: api/lists - Tüm listeleri getir
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ListDto>>> GetLists()
        {
            var lists = await _context.Lists
                .Include(l => l.User)
                .Include(l => l.Words)
                .Select(l => new ListDto
                {
                    Id = l.Id,
                    Title = l.Title,
                    Description = l.Description,
                    ImageUrl = l.ImageUrl,
                    Level = l.Level,
                    WordCount = l.Words.Count,
                    Author = l.User.Username
                })
                .ToListAsync();

            return Ok(lists);
        }

        // GET: api/lists/5 - Belirli bir listeyi getir
        [HttpGet("{id}")]
        public async Task<ActionResult<ListDto>> GetList(int id)
        {
            var list = await _context.Lists
                .Include(l => l.User)
                .Include(l => l.Words)
                .FirstOrDefaultAsync(l => l.Id == id);

            if (list == null)
                return NotFound();

            var listDto = new ListDto
            {
                Id = list.Id,
                Title = list.Title,
                Description = list.Description,
                ImageUrl = list.ImageUrl,
                Level = list.Level,
                WordCount = list.Words.Count,
                Author = list.User.Username
            };

            return Ok(listDto);
        }

        // GET: api/lists/5/words - Belirli bir listenin kelimelerini getir
        [HttpGet("{id}/words")]
        public async Task<ActionResult<IEnumerable<WordDto>>> GetListWords(int id)
        {
            var words = await _context.Words
                .Where(w => w.ListId == id)
                .Select(w => new WordDto
                {
                    Id = w.Id,
                    Word = w.Word1,
                    Meaning = w.Meaning,
                    Example = w.Example,
                    ImageUrl = w.ImageUrl
                })
                .ToListAsync();

            return Ok(words);
        }

        // POST: api/lists - Yeni liste oluştur
        [HttpPost]
        public async Task<ActionResult<ListDto>> CreateList([FromBody] List list)
        {
            _context.Lists.Add(list);
            await _context.SaveChangesAsync();

            var listDto = new ListDto
            {
                Id = list.Id,
                Title = list.Title,
                Description = list.Description,
                ImageUrl = list.ImageUrl,
                Level = list.Level,
                WordCount = 0,
                Author = "User" // Şimdilik sabit, auth eklenince düzelecek
            };

            return CreatedAtAction(nameof(GetList), new { id = list.Id }, listDto);
        }
    }
}
