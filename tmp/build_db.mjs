import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

// Read the parsed document
const content = fs.readFileSync('/tmp/technicians_parsed.txt', 'utf-8');

// Create SQLite database
const dbPath = '/mnt/data/technicians_demo_tmp.db';
const db = new Database(dbPath);

// Create tables
db.exec(`
CREATE TABLE IF NOT EXISTS technicians (
    user_id TEXT PRIMARY KEY,
    display_name TEXT NOT NULL,
    headline TEXT,
    about TEXT,
    years_experience INTEGER,
    hourly_rate_inr REAL,
    rating REAL,
    reviews_count INTEGER,
    completed_jobs INTEGER,
    profile_photo TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    category TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
);

CREATE TABLE IF NOT EXISTS gigs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    title TEXT,
    description TEXT,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
);

CREATE TABLE IF NOT EXISTS packages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gig_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    price_inr REAL NOT NULL,
    duration_hours REAL,
    details TEXT,
    FOREIGN KEY (gig_id) REFERENCES gigs(id)
);

CREATE TABLE IF NOT EXISTS availability (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    day_of_week TEXT NOT NULL,
    time_slots TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
);

CREATE TABLE IF NOT EXISTS locations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    name TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
);

CREATE TABLE IF NOT EXISTS verification_badges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    badge_type TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
);

CREATE TABLE IF NOT EXISTS languages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    language TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
);
`);

// Parse technician entries using a more flexible regex
const techPattern = /#\s+(\d+)\.\s+([^\n]+)\s+User ID:\s+([^\n]+)\s+Headline:\s+([^\n]+)/g;

let techMatches = [...content.matchAll(techPattern)];

console.log(`Found ${techMatches.length} technician entries`);

const insertTech = db.prepare(`
    INSERT OR IGNORE INTO technicians 
    (user_id, display_name, headline, years_experience, hourly_rate_inr, 
     rating, reviews_count, completed_jobs)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const insertService = db.prepare('INSERT INTO services (technician_id, category) VALUES (?, ?)');
const insertLocation = db.prepare('INSERT INTO locations (technician_id, name) VALUES (?, ?)');
const insertLanguage = db.prepare('INSERT INTO languages (technician_id, language) VALUES (?, ?)');
const insertBadge = db.prepare('INSERT INTO verification_badges (technician_id, badge_type) VALUES (?, ?)');
const insertAvailability = db.prepare('INSERT INTO availability (technician_id, day_of_week, time_slots) VALUES (?, ?, ?)');

// Split content into individual technician blocks
const techBlocks = content.split(/(?=#\s+\d+\.\s+[A-Z])/);

let processedCount = 0;

for (const block of techBlocks) {
    if (!block.trim() || !block.includes('User ID:')) continue;
    
    // Extract fields with more flexible patterns
    const userIdMatch = block.match(/User ID:\s*([^\n]+)/);
    const nameMatch = block.match(/#\s+\d+\.\s+([^\n]+)/);
    const headlineMatch = block.match(/Headline:\s*([^\n]+)/);
    const serviceMatch = block.match(/Service:\s*([^\n]+)/);
    const ratingMatch = block.match(/Rating:\s*([\d.]+)\s*\((\d+)\s+reviews?\)/);
    const jobsMatch = block.match(/Completed jobs:\s*(\d+)/);
    const rateMatch = block.match(/Hourly Rate[^\d]*([\d.]+)/);
    const locationsMatch = block.match(/Locations:\s*([^\n]+)/);
    const languagesMatch = block.match(/Languages:\s*([^\n]+)/);
    const badgesMatch = block.match(/Badges:\s*([^\n]+)/);
    const availMatch = block.match(/Availability:\s*([^\n#]+(?:\n(?!#)[^\n]+)*)/);
    
    if (!userIdMatch || !nameMatch) continue;
    
    const userId = userIdMatch[1].trim();
    const displayName = nameMatch[1].trim();
    const headline = headlineMatch ? headlineMatch[1].trim() : '';
    
    // Extract years of experience
    const expMatch = headline.match(/(\d+)\s+yrs?\s+experience/);
    const yearsExp = expMatch ? parseInt(expMatch[1]) : null;
    
    const rating = ratingMatch ? parseFloat(ratingMatch[1]) : null;
    const reviewsCount = ratingMatch ? parseInt(ratingMatch[2]) : null;
    const completedJobs = jobsMatch ? parseInt(jobsMatch[1]) : null;
    const hourlyRate = rateMatch ? parseFloat(rateMatch[1]) : null;
    
    // Insert technician
    try {
        insertTech.run(userId, displayName, headline, yearsExp, hourlyRate, rating, reviewsCount, completedJobs);
        processedCount++;
    } catch (err) {
        console.error(`Error inserting technician ${userId}:`, err.message);
        continue;
    }
    
    // Insert service
    if (serviceMatch) {
        const service = serviceMatch[1].trim();
        insertService.run(userId, service);
    }
    
    // Insert locations
    if (locationsMatch) {
        const locations = locationsMatch[1].split(',').map(l => l.trim());
        for (const loc of locations) {
            if (loc) insertLocation.run(userId, loc);
        }
    }
    
    // Insert languages
    if (languagesMatch) {
        const languages = languagesMatch[1].split(',').map(l => l.trim());
        for (const lang of languages) {
            if (lang) insertLanguage.run(userId, lang);
        }
    }
    
    // Insert badges
    if (badgesMatch) {
        const badges = badgesMatch[1].split(',').map(b => b.trim());
        for (const badge of badges) {
            if (badge) insertBadge.run(userId, badge);
        }
    }
    
    // Insert availability
    if (availMatch) {
        const availStr = availMatch[1];
        const lines = availStr.split(/[;\n]/).map(l => l.trim()).filter(l => l);
        
        for (let line of lines) {
            line = line.replace(/^[•\-]\s*/, '');
            const dayMatch = line.match(/(Mon|Tue|Wed|Thu|Fri|Sat|Sun):\s*(.+)/);
            if (dayMatch) {
                const day = dayMatch[1];
                const slots = dayMatch[2].trim();
                if (slots && slots.toLowerCase() !== 'off') {
                    insertAvailability.run(userId, day, slots);
                }
            }
        }
    }
}

// Create indexes
db.exec(`
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_technicians_user_id ON technicians(user_id);
CREATE INDEX IF NOT EXISTS idx_locations_name ON locations(name);
CREATE INDEX IF NOT EXISTS idx_services_tech_id ON services(technician_id);
CREATE INDEX IF NOT EXISTS idx_technicians_rating ON technicians(rating DESC);
`);

// Generate statistics
const totalTechs = db.prepare('SELECT COUNT(*) as count FROM technicians').get().count;

const serviceCounts = db.prepare(`
    SELECT category, COUNT(*) as count 
    FROM services 
    GROUP BY category 
    ORDER BY count DESC
`).all();

const topTechs = db.prepare(`
    SELECT user_id, display_name, rating, reviews_count, completed_jobs, hourly_rate_inr
    FROM technicians 
    ORDER BY rating DESC, reviews_count DESC
    LIMIT 5
`).all();

console.log(`\n✅ Database created successfully: ${dbPath}`);
console.log(`\n📊 SUMMARY:`);
console.log(`Total technicians: ${totalTechs}`);
console.log(`\nTechnicians per service:`);
for (const { category, count } of serviceCounts) {
    console.log(`  - ${category}: ${count}`);
}

console.log(`\n🌟 Top 5 Technicians (sample):`);
topTechs.forEach((tech, i) => {
    console.log(`${i + 1}. ${tech.display_name} (ID: ${tech.user_id})`);
    console.log(`   Rating: ${tech.rating} ⭐ | Reviews: ${tech.reviews_count} | Jobs: ${tech.completed_jobs} | Rate: ₹${tech.hourly_rate_inr}/hr`);
});

console.log(`\n💡 EXAMPLE SQL QUERIES:\n`);
console.log(`1. Search by service (Electrical):`);
console.log(`   SELECT t.display_name, t.rating, t.hourly_rate_inr`);
console.log(`   FROM technicians t`);
console.log(`   JOIN services s ON t.user_id = s.technician_id`);
console.log(`   WHERE s.category = 'Electrical'`);
console.log(`   ORDER BY t.rating DESC LIMIT 10;\n`);

console.log(`2. Top-rated technicians (rating >= 4.5):`);
console.log(`   SELECT display_name, rating, reviews_count, completed_jobs`);
console.log(`   FROM technicians`);
console.log(`   WHERE rating >= 4.5`);
console.log(`   ORDER BY rating DESC, reviews_count DESC LIMIT 10;\n`);

console.log(`3. Find technicians in specific location (Hinjewadi):`);
console.log(`   SELECT DISTINCT t.display_name, t.rating, l.name as location`);
console.log(`   FROM technicians t`);
console.log(`   JOIN locations l ON t.user_id = l.technician_id`);
console.log(`   WHERE l.name = 'Hinjewadi'`);
console.log(`   ORDER BY t.rating DESC;\n`);

console.log(`4. Technicians available on Monday:`);
console.log(`   SELECT DISTINCT t.display_name, t.rating, a.time_slots`);
console.log(`   FROM technicians t`);
console.log(`   JOIN availability a ON t.user_id = a.technician_id`);
console.log(`   WHERE a.day_of_week = 'Mon'`);
console.log(`   ORDER BY t.rating DESC LIMIT 10;\n`);

console.log(`5. Most experienced technicians by service:`);
console.log(`   SELECT t.display_name, s.category, t.years_experience, t.rating`);
console.log(`   FROM technicians t`);
console.log(`   JOIN services s ON t.user_id = s.technician_id`);
console.log(`   WHERE s.category = 'Plumbing'`);
console.log(`   ORDER BY t.years_experience DESC, t.rating DESC LIMIT 10;\n`);

db.close();
console.log(`✅ Database file: ${dbPath}`);
