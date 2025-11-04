using FlashcardApi.Models;
using Microsoft.EntityFrameworkCore;

namespace FlashcardApi.Data
{
    public static class SeedData
    {
        public static async Task Initialize(AppDbContext context)
        {
            // Veriler zaten database'de - SeedData artık gerekli değil
            // Bu fonksiyon boş bırakıldı çünkü veriler mevcut
            return;
            
            
            User adminUser;
            if (!await context.Users.AnyAsync())
            {
                adminUser = new User
                {
                    Username = "admin",
                    Email = "admin@flashcard.com",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123")
                };
                context.Users.Add(adminUser);
                await context.SaveChangesAsync();
            }
            else
            {
                adminUser = await context.Users.FirstAsync();
            }

            // Hazır listeler oluştur (eğer yoksa)
            var existingLists = await context.Lists.ToListAsync();
            List[] lists;
            
            if (!existingLists.Any())
            {
                lists = new[]
            {
                // A1 Level - Beginner English
                new List
                {
                    Title = "Essential English Words - A1",
                    Description = "Most common English words for absolute beginners",
                    Level = "A1",
                    ImageUrl = "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
                    UserId = adminUser.Id
                },
                // A2 Level - Elementary English
                new List
                {
                    Title = "Daily English Vocabulary - A2",
                    Description = "Common words for everyday conversations",
                    Level = "A2",
                    ImageUrl = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&h=200&fit=crop",
                    UserId = adminUser.Id
                },
                // B1 Level - Intermediate English
                new List
                {
                    Title = "Business English Essentials - B1",
                    Description = "Professional vocabulary for work and business",
                    Level = "B1",
                    ImageUrl = "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=200&fit=crop",
                    UserId = adminUser.Id
                },
                // B2 Level - Upper Intermediate English
                new List
                {
                    Title = "Advanced Vocabulary - B2",
                    Description = "Sophisticated words for fluent conversations",
                    Level = "B2",
                    ImageUrl = "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=300&h=200&fit=crop",
                    UserId = adminUser.Id
                },
                new List
    {
        Title = "At Home",
        Description = "Evde kullanılan eşyalar ve terimler",
        Level = "A1",
        ImageUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&h=200&fit=crop",
        UserId = adminUser.Id
    },
    new List
    {
        Title = "In the Restaurant",
        Description = "Yemek siparişi verirken ve restoran kelimeleri",
        Level = "A2",
        ImageUrl = "https://images.unsplash.com/photo-1541542684-4e5e3c1a3f3c?w=300&h=200&fit=crop",
        UserId = adminUser.Id
    },
    new List
    {
        Title = "At the Airport",
        Description = "Seyahat ve havaalanı terimleri",
        Level = "A2",
        ImageUrl = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=200&fit=crop",
        UserId = adminUser.Id
    },
    new List
    {
        Title = "Shopping Time",
        Description = "Alışverişte kullanılan kelimeler",
        Level = "A2",
        ImageUrl = "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=300&h=200&fit=crop",
        UserId = adminUser.Id
    },
    new List
    {
        Title = "School Life",
        Description = "Okulda kullanılan kelimeler ve ifadeler",
        Level = "A1",
        ImageUrl = "https://images.unsplash.com/photo-1588072432836-e10032774350?w=300&h=200&fit=crop",
        UserId = adminUser.Id
    },
    new List
    {
        Title = "Common Phrases",
        Description = "Günlük konuşmalarda sık geçen ifadeler",
        Level = "A1",
        ImageUrl = "https://images.unsplash.com/photo-1520975918318-3b1a2784b3f4?w=300&h=200&fit=crop",
        UserId = adminUser.Id
    },
    // 🌳 Nature List
new List
{
    Title = "In Nature",
    Description = "Learn words about the natural world and environment",
    Level = "A2",
    ImageUrl = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=200&fit=crop",
    UserId = adminUser.Id
},

// 💻 Technology & Internet
new List
{
    Title = "Technology & Internet",
    Description = "Everyday tech and digital life vocabulary",
    Level = "B1",
    ImageUrl = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300&h=200&fit=crop",
    UserId = adminUser.Id
},

// 🧳 Traveling & Transportation
new List
{
    Title = "Traveling & Transportation",
    Description = "Words for travel, vehicles, and moving around",
    Level = "A2",
    ImageUrl = "https://images.unsplash.com/photo-1502920514313-52581002a659?w=300&h=200&fit=crop",
    UserId = adminUser.Id
},

// 🏥 Health & Body
new List
{
    Title = "Health & Body",
    Description = "Learn words for health, body, and medicine",
    Level = "A2",
    ImageUrl = "https://images.unsplash.com/photo-1588776814546-ec9f0aee97d3?w=300&h=200&fit=crop",
    UserId = adminUser.Id
},

// 🎨 Hobbies & Free Time
new List
{
    Title = "Hobbies & Free Time",
    Description = "Common words for hobbies and leisure activities",
    Level = "A2",
    ImageUrl = "https://images.unsplash.com/photo-1515169067865-5387ec356754?w=300&h=200&fit=crop",
    UserId = adminUser.Id
},

// 🌆 In the City
new List
{
    Title = "In the City",
    Description = "Common words for life and places in the city",
    Level = "A2",
    ImageUrl = "https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=300&h=200&fit=crop",
    UserId = adminUser.Id
},




                
     //       *************************                            
            };

                context.Lists.AddRange(lists);
                await context.SaveChangesAsync();
            }
            else
            {
                lists = existingLists.ToArray();
            }

            // A1 Level - Essential English Words
var a1Words = new[]
{
    new Word { Word1 = "hello", Meaning = "birini selamlama", Example = "Hello, how are you today?", ListId = lists[0].Id },
    new Word { Word1 = "goodbye", Meaning = "veda etme", Example = "Goodbye, see you tomorrow!", ListId = lists[0].Id },
    new Word { Word1 = "please", Meaning = "rica etme", Example = "Can you help me, please?", ListId = lists[0].Id },
    new Word { Word1 = "thank you", Meaning = "teşekkür etme", Example = "Thank you for your help.", ListId = lists[0].Id },
    new Word { Word1 = "yes", Meaning = "olumlu cevap", Example = "Yes, I understand.", ListId = lists[0].Id },
    new Word { Word1 = "no", Meaning = "olumsuz cevap", Example = "No, thank you.", ListId = lists[0].Id },
    new Word { Word1 = "water", Meaning = "içilen sıvı", Example = "Can I have a glass of water?", ListId = lists[0].Id },
    new Word { Word1 = "food", Meaning = "yenilen şeyler", Example = "The food was delicious.", ListId = lists[0].Id },
    new Word { Word1 = "house", Meaning = "birinin yaşadığı yer", Example = "I live in a small house.", ListId = lists[0].Id },
    new Word { Word1 = "friend", Meaning = "sevilen kişi", Example = "She is my best friend.", ListId = lists[0].Id },
    new Word { Word1 = "work", Meaning = "iş, meslek", Example = "I go to work every day.", ListId = lists[0].Id },
    new Word { Word1 = "school", Meaning = "okul", Example = "Children go to school.", ListId = lists[0].Id },
    new Word { Word1 = "family", Meaning = "aile", Example = "I love my family.", ListId = lists[0].Id },
    new Word { Word1 = "time", Meaning = "zaman", Example = "What time is it?", ListId = lists[0].Id },
    new Word { Word1 = "day", Meaning = "gün", Example = "Have a nice day!", ListId = lists[0].Id }
};

// A2 Level - Daily English Vocabulary
var a2Words = new[]
{
    new Word { Word1 = "understand", Meaning = "anlamak", Example = "I don't understand this question.", ListId = lists[1].Id },
    new Word { Word1 = "journey", Meaning = "seyahat", Example = "The journey took three hours.", ListId = lists[1].Id },
    new Word { Word1 = "comfortable", Meaning = "rahat", Example = "This chair is very comfortable.", ListId = lists[1].Id },
    new Word { Word1 = "difficult", Meaning = "zor", Example = "Learning a language is difficult.", ListId = lists[1].Id },
    new Word { Word1 = "important", Meaning = "önemli", Example = "Education is very important.", ListId = lists[1].Id },
    new Word { Word1 = "interesting", Meaning = "ilginç", Example = "This book is very interesting.", ListId = lists[1].Id },
    new Word { Word1 = "weather", Meaning = "hava durumu", Example = "The weather is nice today.", ListId = lists[1].Id },
    new Word { Word1 = "restaurant", Meaning = "restoran", Example = "Let's go to that restaurant.", ListId = lists[1].Id },
    new Word { Word1 = "holiday", Meaning = "tatil", Example = "We're going on holiday next week.", ListId = lists[1].Id },
    new Word { Word1 = "luggage", Meaning = "bagaj", Example = "Please pick up your luggage.", ListId = lists[1].Id },
    new Word { Word1 = "relationship", Meaning = "ilişki", Example = "They have a good relationship.", ListId = lists[1].Id },
    new Word { Word1 = "traffic", Meaning = "trafik", Example = "The traffic is heavy today.", ListId = lists[1].Id },
    new Word { Word1 = "appointment", Meaning = "randevu", Example = "I have a dentist appointment.", ListId = lists[1].Id },
    new Word { Word1 = "receipt", Meaning = "fiş", Example = "Can I have a receipt?", ListId = lists[1].Id },
    new Word { Word1 = "environment", Meaning = "çevre", Example = "We must protect the environment.", ListId = lists[1].Id }
};

// B1 Level - Business English Essentials
var b1Words = new[]
{
    new Word { Word1 = "deadline", Meaning = "son teslim tarihi", Example = "The deadline is next Friday.", ListId = lists[2].Id },
    new Word { Word1 = "meeting", Meaning = "toplantı", Example = "We have a meeting at 3 PM.", ListId = lists[2].Id },
    new Word { Word1 = "presentation", Meaning = "sunum", Example = "She gave an excellent presentation.", ListId = lists[2].Id },
    new Word { Word1 = "schedule", Meaning = "program, plan", Example = "Check my schedule for availability.", ListId = lists[2].Id },
    new Word { Word1 = "colleague", Meaning = "iş arkadaşı", Example = "I'll discuss this with my colleague.", ListId = lists[2].Id },
    new Word { Word1 = "negotiate", Meaning = "müzakere etmek", Example = "We need to negotiate the terms.", ListId = lists[2].Id },
    new Word { Word1 = "budget", Meaning = "bütçe", Example = "We're working within a tight budget.", ListId = lists[2].Id },
    new Word { Word1 = "strategy", Meaning = "strateji", Example = "We need a new marketing strategy.", ListId = lists[2].Id },
    new Word { Word1 = "contract", Meaning = "sözleşme", Example = "Please review the contract.", ListId = lists[2].Id },
    new Word { Word1 = "proposal", Meaning = "öneri, teklif", Example = "Submit your proposal by Monday.", ListId = lists[2].Id },
    new Word { Word1 = "promotion", Meaning = "terfi", Example = "She got a promotion last month.", ListId = lists[2].Id },
    new Word { Word1 = "responsibility", Meaning = "sorumluluk", Example = "That's your responsibility.", ListId = lists[2].Id },
    new Word { Word1 = "management", Meaning = "yönetim", Example = "The management decided to restructure.", ListId = lists[2].Id },
    new Word { Word1 = "revenue", Meaning = "gelir", Example = "Our revenue increased 15% this quarter.", ListId = lists[2].Id },
    new Word { Word1 = "performance", Meaning = "performans", Example = "Your performance was outstanding.", ListId = lists[2].Id }
};

// B2 Level - Advanced Vocabulary
var b2Words = new[]
{
    new Word { Word1 = "comprehensive", Meaning = "kapsamlı", Example = "This is a comprehensive guide.", ListId = lists[3].Id },
    new Word { Word1 = "scrutinize", Meaning = "dikkatlice incelemek", Example = "They will scrutinize every detail.", ListId = lists[3].Id },
    new Word { Word1 = "advocate", Meaning = "desteklemek, savunmak", Example = "I advocate for sustainable practices.", ListId = lists[3].Id },
    new Word { Word1 = "elaborate", Meaning = "ayrıntılı açıklamak", Example = "Please elaborate on your point.", ListId = lists[3].Id },
    new Word { Word1 = "substantial", Meaning = "büyük, önemli", Example = "There's been a substantial improvement.", ListId = lists[3].Id },
    new Word { Word1 = "inevitable", Meaning = "kaçınılmaz", Example = "Change is inevitable in business.", ListId = lists[3].Id },
    new Word { Word1 = "sophisticated", Meaning = "karmaşık, gelişmiş", Example = "This is a sophisticated solution.", ListId = lists[3].Id },
    new Word { Word1 = "integrate", Meaning = "birleştirmek", Example = "We need to integrate these systems.", ListId = lists[3].Id },
    new Word { Word1 = "significant", Meaning = "önemli", Example = "This represents a significant change.", ListId = lists[3].Id },
    new Word { Word1 = "profound", Meaning = "derin, etkileyici", Example = "His words had a profound impact.", ListId = lists[3].Id },
    new Word { Word1 = "facilitate", Meaning = "kolaylaştırmak", Example = "This will facilitate communication.", ListId = lists[3].Id },
    new Word { Word1 = "consequence", Meaning = "sonuç", Example = "Consider the consequences carefully.", ListId = lists[3].Id },
    new Word { Word1 = "analytical", Meaning = "analitik, çözümleyici", Example = "She has strong analytical skills.", ListId = lists[3].Id },
    new Word { Word1 = "perspective", Meaning = "bakış açısı", Example = "From a different perspective...", ListId = lists[3].Id },
    new Word { Word1 = "comprehensive", Meaning = "her şeyi kapsayan", Example = "A comprehensive review is needed.", ListId = lists[3].Id }
};
var homeWords = new[]
{
    new Word { Word1 = "chair", Meaning = "sandalye", Example = "I sit on the chair.", ListId = lists[4].Id },
    new Word { Word1 = "table", Meaning = "masa", Example = "The table is made of wood.", ListId = lists[4].Id },
    new Word { Word1 = "lamp", Meaning = "lamba", Example = "Turn on the lamp, please.", ListId = lists[4].Id },
    new Word { Word1 = "bed", Meaning = "yatak", Example = "I sleep on the bed.", ListId = lists[4].Id },
    new Word { Word1 = "mirror", Meaning = "ayna", Example = "She looked at herself in the mirror.", ListId = lists[4].Id },
    new Word { Word1 = "door", Meaning = "kapı", Example = "Please close the door.", ListId = lists[4].Id },
    new Word { Word1 = "window", Meaning = "pencere", Example = "The window is open.", ListId = lists[4].Id },
    new Word { Word1 = "kitchen", Meaning = "mutfak", Example = "We cook in the kitchen.", ListId = lists[4].Id },
    new Word { Word1 = "carpet", Meaning = "halı", Example = "The carpet is very soft.", ListId = lists[4].Id },
    new Word { Word1 = "fridge", Meaning = "buzdolabı", Example = "Milk is in the fridge.", ListId = lists[4].Id },
    new Word { Word1 = "pillow", Meaning = "yastık", Example = "She bought a new pillow.", ListId = lists[4].Id },
    new Word { Word1 = "sofa", Meaning = "kanepe", Example = "They are sitting on the sofa.", ListId = lists[4].Id }
};
var restaurantWords = new[]
{
    new Word { Word1 = "menu", Meaning = "menü", Example = "Can I see the menu, please?", ListId = lists[5].Id },
    new Word { Word1 = "waiter", Meaning = "garson", Example = "The waiter brought our food.", ListId = lists[5].Id },
    new Word { Word1 = "bill", Meaning = "hesap", Example = "Can we have the bill, please?", ListId = lists[5].Id },
    new Word { Word1 = "dish", Meaning = "yemek", Example = "This is my favorite dish.", ListId = lists[5].Id },
    new Word { Word1 = "fork", Meaning = "çatal", Example = "Use your fork and knife properly.", ListId = lists[5].Id },
    new Word { Word1 = "knife", Meaning = "bıçak", Example = "The knife is sharp.", ListId = lists[5].Id },
    new Word { Word1 = "glass", Meaning = "bardak", Example = "He poured water into the glass.", ListId = lists[5].Id },
    new Word { Word1 = "soup", Meaning = "çorba", Example = "The soup is hot.", ListId = lists[5].Id },
    new Word { Word1 = "salad", Meaning = "salata", Example = "I ordered a green salad.", ListId = lists[5].Id },
    new Word { Word1 = "dessert", Meaning = "tatlı", Example = "We had ice cream for dessert.", ListId = lists[5].Id },
    new Word { Word1 = "reservation", Meaning = "rezervasyon", Example = "I made a table reservation.", ListId = lists[5].Id },
    new Word { Word1 = "tip", Meaning = "bahşiş", Example = "Don't forget to leave a tip.", ListId = lists[5].Id }
};
var airportWords = new[]
{
    new Word { Word1 = "luggage", Meaning = "bagaj", Example = "My luggage is very heavy.", ListId = lists[6].Id },
    new Word { Word1 = "passport", Meaning = "pasaport", Example = "Don't forget your passport.", ListId = lists[6].Id },
    new Word { Word1 = "flight", Meaning = "uçuş", Example = "Our flight is delayed.", ListId = lists[6].Id },
    new Word { Word1 = "ticket", Meaning = "bilet", Example = "I booked my ticket online.", ListId = lists[6].Id },
    new Word { Word1 = "gate", Meaning = "kapı (uçuş)", Example = "We are boarding at gate 5.", ListId = lists[6].Id },
    new Word { Word1 = "departure", Meaning = "kalkış", Example = "Departure is at 10 a.m.", ListId = lists[6].Id },
    new Word { Word1 = "arrival", Meaning = "varış", Example = "The arrival area is crowded.", ListId = lists[6].Id },
    new Word { Word1 = "customs", Meaning = "gümrük", Example = "We passed through customs quickly.", ListId = lists[6].Id },
    new Word { Word1 = "boarding pass", Meaning = "biniş kartı", Example = "Show your boarding pass at the gate.", ListId = lists[6].Id },
    new Word { Word1 = "delay", Meaning = "gecikme", Example = "The flight was delayed due to weather.", ListId = lists[6].Id },
    new Word { Word1 = "pilot", Meaning = "pilot", Example = "The pilot greeted the passengers.", ListId = lists[6].Id },
    new Word { Word1 = "airline", Meaning = "havayolu", Example = "Which airline are you flying with?", ListId = lists[6].Id }
};
var shoppingWords = new[]
{
    new Word { Word1 = "price", Meaning = "fiyat", Example = "What is the price of this shirt?", ListId = lists[7].Id },
    new Word { Word1 = "sale", Meaning = "indirim", Example = "There is a big sale this weekend.", ListId = lists[7].Id },
    new Word { Word1 = "cash", Meaning = "nakit", Example = "Do you prefer cash or card?", ListId = lists[7].Id },
    new Word { Word1 = "receipt", Meaning = "fiş", Example = "Don't forget to take your receipt.", ListId = lists[7].Id },
    new Word { Word1 = "customer", Meaning = "müşteri", Example = "The customer is always right.", ListId = lists[7].Id },
    new Word { Word1 = "store", Meaning = "mağaza", Example = "I bought this from a store downtown.", ListId = lists[7].Id },
    new Word { Word1 = "size", Meaning = "beden", Example = "What size do you wear?", ListId = lists[7].Id },
    new Word { Word1 = "discount", Meaning = "indirim", Example = "You get a 10% discount.", ListId = lists[7].Id },
    new Word { Word1 = "credit card", Meaning = "kredi kartı", Example = "I paid with my credit card.", ListId = lists[7].Id },
    new Word { Word1 = "shopping bag", Meaning = "alışveriş çantası", Example = "I need a shopping bag, please.", ListId = lists[7].Id },
    new Word { Word1 = "fitting room", Meaning = "deneme kabini", Example = "The fitting room is on the left.", ListId = lists[7].Id },
    new Word { Word1 = "cashier", Meaning = "kasiyer", Example = "The cashier gave me change.", ListId = lists[7].Id }
};
var schoolWords = new[]
{
    new Word { Word1 = "teacher", Meaning = "öğretmen", Example = "The teacher is explaining the lesson.", ListId = lists[8].Id },
    new Word { Word1 = "student", Meaning = "öğrenci", Example = "Every student must do their homework.", ListId = lists[8].Id },
    new Word { Word1 = "homework", Meaning = "ev ödevi", Example = "I finished my homework.", ListId = lists[8].Id },
    new Word { Word1 = "exam", Meaning = "sınav", Example = "The exam starts at 9 o'clock.", ListId = lists[8].Id },
    new Word { Word1 = "subject", Meaning = "ders (konu)", Example = "My favorite subject is math.", ListId = lists[8].Id },
    new Word { Word1 = "classroom", Meaning = "sınıf", Example = "Our classroom is big and bright.", ListId = lists[8].Id },
    new Word { Word1 = "lesson", Meaning = "ders", Example = "Today's lesson is about animals.", ListId = lists[8].Id },
    new Word { Word1 = "library", Meaning = "kütüphane", Example = "I borrowed a book from the library.", ListId = lists[8].Id },
    new Word { Word1 = "blackboard", Meaning = "tahta", Example = "The teacher wrote on the blackboard.", ListId = lists[8].Id },
    new Word { Word1 = "principal", Meaning = "müdür", Example = "The principal gave a speech.", ListId = lists[8].Id }
};
var phrasesWords = new[]
{
    new Word { Word1 = "how are you", Meaning = "nasılsın", Example = "How are you today?", ListId = lists[9].Id },
    new Word { Word1 = "thank you", Meaning = "teşekkür ederim", Example = "Thank you for your help.", ListId = lists[9].Id },
    new Word { Word1 = "see you later", Meaning = "sonra görüşürüz", Example = "See you later!", ListId = lists[9].Id },
    new Word { Word1 = "good morning", Meaning = "günaydın", Example = "Good morning, everyone!", ListId = lists[9].Id },
    new Word { Word1 = "good night", Meaning = "iyi geceler", Example = "Good night, sleep well.", ListId = lists[9].Id },
    new Word { Word1 = "excuse me", Meaning = "afedersiniz", Example = "Excuse me, where is the station?", ListId = lists[9].Id },
    new Word { Word1 = "I’m sorry", Meaning = "üzgünüm", Example = "I'm sorry for being late.", ListId = lists[9].Id },
    new Word { Word1 = "you're welcome", Meaning = "rica ederim", Example = "You're welcome!", ListId = lists[9].Id },
    new Word { Word1 = "what time is it", Meaning = "saat kaç", Example = "What time is it now?", ListId = lists[9].Id },
    new Word { Word1 = "where are you from", Meaning = "nerelisin", Example = "Where are you from?", ListId = lists[9].Id }
};
var natureWords = new[]
{
    new Word { Word1 = "tree", Meaning = "ağaç", Example = "There is a big tree in the garden.", ListId = lists[10].Id },
    new Word { Word1 = "mountain", Meaning = "dağ", Example = "We climbed the mountain yesterday.", ListId = lists[10].Id },
    new Word { Word1 = "river", Meaning = "nehir", Example = "The river flows through the valley.", ListId = lists[10].Id },
    new Word { Word1 = "lake", Meaning = "göl", Example = "They swam in the lake.", ListId = lists[10].Id },
    new Word { Word1 = "forest", Meaning = "orman", Example = "The forest is full of tall trees.", ListId = lists[10].Id },
    new Word { Word1 = "flower", Meaning = "çiçek", Example = "She picked a red flower.", ListId = lists[10].Id },
    new Word { Word1 = "rain", Meaning = "yağmur", Example = "The rain started in the afternoon.", ListId = lists[10].Id },
    new Word { Word1 = "snow", Meaning = "kar", Example = "Snow covered the mountains.", ListId = lists[10].Id },
    new Word { Word1 = "wind", Meaning = "rüzgar", Example = "The wind is blowing hard.", ListId = lists[10].Id },
    new Word { Word1 = "sunshine", Meaning = "güneş ışığı", Example = "I love the warm sunshine.", ListId = lists[10].Id },
    new Word { Word1 = "cloud", Meaning = "bulut", Example = "There is a dark cloud in the sky.", ListId = lists[10].Id },
    new Word { Word1 = "sea", Meaning = "deniz", Example = "The sea is calm today.", ListId = lists[10].Id }
};
var techWords = new[]
{
    new Word { Word1 = "computer", Meaning = "bilgisayar", Example = "I bought a new computer.", ListId = lists[11].Id },
    new Word { Word1 = "keyboard", Meaning = "klavye", Example = "The keyboard is wireless.", ListId = lists[11].Id },
    new Word { Word1 = "screen", Meaning = "ekran", Example = "The screen is very bright.", ListId = lists[11].Id },
    new Word { Word1 = "mouse", Meaning = "fare", Example = "My mouse stopped working.", ListId = lists[11].Id },
    new Word { Word1 = "password", Meaning = "şifre", Example = "Never share your password.", ListId = lists[11].Id },
    new Word { Word1 = "email", Meaning = "e-posta", Example = "I sent you an email.", ListId = lists[11].Id },
    new Word { Word1 = "internet", Meaning = "internet", Example = "The internet connection is slow.", ListId = lists[11].Id },
    new Word { Word1 = "website", Meaning = "web sitesi", Example = "That website looks great.", ListId = lists[11].Id },
    new Word { Word1 = "upload", Meaning = "yüklemek", Example = "I need to upload this file.", ListId = lists[11].Id },
    new Word { Word1 = "download", Meaning = "indirmek", Example = "You can download the app here.", ListId = lists[11].Id },
    new Word { Word1 = "smartphone", Meaning = "akıllı telefon", Example = "My smartphone battery is low.", ListId = lists[11].Id },
    new Word { Word1 = "app", Meaning = "uygulama", Example = "This app helps you learn English.", ListId = lists[7].Id }
};
var travelWords = new[]
{
    new Word { Word1 = "bus", Meaning = "otobüs", Example = "We took the bus to the city.", ListId = lists[12].Id },
    new Word { Word1 = "train", Meaning = "tren", Example = "The train arrives at platform 3.", ListId = lists[12].Id },
    new Word { Word1 = "ticket", Meaning = "bilet", Example = "I bought a ticket to London.", ListId = lists[12].Id },
    new Word { Word1 = "map", Meaning = "harita", Example = "She looked at the map.", ListId = lists[12].Id },
    new Word { Word1 = "journey", Meaning = "seyahat", Example = "The journey took five hours.", ListId = lists[12].Id },
    new Word { Word1 = "airport", Meaning = "havaalanı", Example = "We arrived at the airport early.", ListId = lists[12].Id },
    new Word { Word1 = "station", Meaning = "istasyon", Example = "The train station is crowded.", ListId = lists[12].Id },
    new Word { Word1 = "car", Meaning = "araba", Example = "He drives a red car.", ListId = lists[12].Id },
    new Word { Word1 = "bicycle", Meaning = "bisiklet", Example = "I ride my bicycle to school.", ListId = lists[12].Id },
    new Word { Word1 = "plane", Meaning = "uçak", Example = "The plane takes off at 9 a.m.", ListId = lists[12].Id },
    new Word { Word1 = "subway", Meaning = "metro", Example = "The subway is fast and cheap.", ListId = lists[12].Id },
    new Word { Word1 = "taxi", Meaning = "taksi", Example = "We took a taxi to the hotel.", ListId = lists[12].Id }
};
var healthWords = new[]
{
    new Word { Word1 = "doctor", Meaning = "doktor", Example = "The doctor gave me some medicine.", ListId = lists[13].Id },
    new Word { Word1 = "nurse", Meaning = "hemşire", Example = "The nurse took my temperature.", ListId = lists[13].Id },
    new Word { Word1 = "hospital", Meaning = "hastane", Example = "He went to the hospital after the accident.", ListId = lists[13].Id },
    new Word { Word1 = "medicine", Meaning = "ilaç", Example = "Take your medicine after meals.", ListId = lists[13].Id },
    new Word { Word1 = "pain", Meaning = "ağrı", Example = "I have a pain in my back.", ListId = lists[13].Id },
    new Word { Word1 = "fever", Meaning = "ateş", Example = "She has a high fever.", ListId = lists[13].Id },
    new Word { Word1 = "cough", Meaning = "öksürük", Example = "His cough is getting worse.", ListId = lists[13].Id },
    new Word { Word1 = "headache", Meaning = "baş ağrısı", Example = "I have a terrible headache.", ListId = lists[13].Id },
    new Word { Word1 = "toothache", Meaning = "diş ağrısı", Example = "I went to the dentist for my toothache.", ListId = lists[13].Id },
    new Word { Word1 = "exercise", Meaning = "egzersiz", Example = "Regular exercise keeps you healthy.", ListId = lists[13].Id },
    new Word { Word1 = "diet", Meaning = "diyet", Example = "He follows a healthy diet.", ListId = lists[13].Id },
    new Word { Word1 = "ambulance", Meaning = "ambulans", Example = "The ambulance arrived quickly.", ListId = lists[13].Id }
};
var hobbiesWords = new[]
{
    new Word { Word1 = "music", Meaning = "müzik", Example = "I love listening to music.", ListId = lists[14].Id },
    new Word { Word1 = "painting", Meaning = "resim yapmak", Example = "She enjoys painting landscapes.", ListId = lists[14].Id },
    new Word { Word1 = "reading", Meaning = "okuma", Example = "Reading books is relaxing.", ListId = lists[14].Id },
    new Word { Word1 = "dancing", Meaning = "dans etmek", Example = "They like dancing together.", ListId = lists[14].Id },
    new Word { Word1 = "cooking", Meaning = "yemek pişirme", Example = "Cooking is my favorite hobby.", ListId = lists[14].Id },
    new Word { Word1 = "photography", Meaning = "fotoğrafçılık", Example = "He started photography last year.", ListId = lists[14].Id },
    new Word { Word1 = "traveling", Meaning = "seyahat etmek", Example = "Traveling makes me happy.", ListId = lists[14].Id },
    new Word { Word1 = "swimming", Meaning = "yüzme", Example = "Swimming is good for your health.", ListId = lists[14].Id },
    new Word { Word1 = "cycling", Meaning = "bisiklet sürme", Example = "I go cycling every weekend.", ListId = lists[14].Id },
    new Word { Word1 = "watching movies", Meaning = "film izleme", Example = "We like watching movies at home.", ListId = lists[14].Id },
    new Word { Word1 = "fishing", Meaning = "balık tutma", Example = "Fishing is a peaceful hobby.", ListId = lists[14].Id },
    new Word { Word1 = "gardening", Meaning = "bahçecilik", Example = "My grandfather loves gardening.", ListId = lists[14].Id }
};
var cityWords = new[]
{
    new Word { Word1 = "street", Meaning = "sokak", Example = "There are many shops on this street.", ListId = lists[15].Id },
    new Word { Word1 = "building", Meaning = "bina", Example = "This building is very old.", ListId = lists[15].Id },
    new Word { Word1 = "bank", Meaning = "banka", Example = "I went to the bank to withdraw money.", ListId = lists[15].Id },
    new Word { Word1 = "post office", Meaning = "postane", Example = "She mailed the letter at the post office.", ListId = lists[15].Id },
    new Word { Word1 = "police station", Meaning = "karakol", Example = "The police station is near the park.", ListId = lists[15].Id },
    new Word { Word1 = "museum", Meaning = "müze", Example = "We visited the art museum.", ListId = lists[15].Id },
    new Word { Word1 = "park", Meaning = "park", Example = "Children are playing in the park.", ListId = lists[15].Id },
    new Word { Word1 = "bridge", Meaning = "köprü", Example = "The bridge crosses the river.", ListId = lists[15].Id },
    new Word { Word1 = "bus stop", Meaning = "otobüs durağı", Example = "The bus stop is right there.", ListId = lists[15].Id },
    new Word { Word1 = "traffic", Meaning = "trafik", Example = "The traffic is heavy this morning.", ListId = lists[15].Id },
    new Word { Word1 = "supermarket", Meaning = "süpermarket", Example = "We buy vegetables from the supermarket.", ListId = lists[15].Id },
    new Word { Word1 = "cinema", Meaning = "sinema", Example = "Let's go to the cinema tonight.", ListId = lists[15].Id }
};



            // Tüm kelimeleri ekle
            context.Words.AddRange(a1Words);
            context.Words.AddRange(a2Words);
            context.Words.AddRange(b1Words);
            context.Words.AddRange(b2Words);

            context.Words.AddRange(homeWords);
            context.Words.AddRange(restaurantWords);
            context.Words.AddRange(airportWords);
            context.Words.AddRange(shoppingWords);
            context.Words.AddRange(schoolWords);
            context.Words.AddRange(phrasesWords);

            context.Words.AddRange(natureWords);
            context.Words.AddRange(techWords);
            context.Words.AddRange(travelWords);
            context.Words.AddRange(healthWords);
            context.Words.AddRange(hobbiesWords);
            context.Words.AddRange(cityWords);

            await context.SaveChangesAsync();
        }
    }
}
