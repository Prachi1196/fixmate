#!/usr/bin/env python3
import sqlite3
import re
import json
from pathlib import Path

# Read the parsed document
with open('/tmp/technicians_parsed.txt', 'r') as f:
    content = f.read()

# Create SQLite database
db_path = '/mnt/data/technicians_demo_tmp.db'
conn = sqlite3.connect(db_path)
cursor = conn.cursor()

# Create tables
cursor.execute('''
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
)
''')

cursor.execute('''
CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    category TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
)
''')

cursor.execute('''
CREATE TABLE IF NOT EXISTS gigs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    title TEXT,
    description TEXT,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
)
''')

cursor.execute('''
CREATE TABLE IF NOT EXISTS packages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gig_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    price_inr REAL NOT NULL,
    duration_hours REAL,
    details TEXT,
    FOREIGN KEY (gig_id) REFERENCES gigs(id)
)
''')

cursor.execute('''
CREATE TABLE IF NOT EXISTS availability (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    day_of_week TEXT NOT NULL,
    time_slots TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
)
''')

cursor.execute('''
CREATE TABLE IF NOT EXISTS locations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    name TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
)
''')

cursor.execute('''
CREATE TABLE IF NOT EXISTS verification_badges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    badge_type TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
)
''')

cursor.execute('''
CREATE TABLE IF NOT EXISTS languages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    technician_id TEXT NOT NULL,
    language TEXT NOT NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(user_id)
)
''')

# Parse technician entries
tech_pattern = r'#\s+(\d+)\.\s+([^\n]+)\n\nUser ID:\s+([^\n]+)\n\nHeadline:\s+([^\n]+)\n\n(?:Service:\s+([^\n]+)\n\n)?Rating:\s+([\d.]+)\s+\((\d+)\s+reviews\),\s+Completed jobs:\s+(\d+)\n\nHourly Rate \(INR\):\s+([\d.]+)\n\nLocations:\s+([^\n]+)\n\n(?:Languages:\s+([^\n]+)\n\n)?(?:Badges:\s+([^\n]+)\n\n)?(?:•\s+)?Gig:\s+([^\n]+)\n\n(?:Availability:\s+([^\n]+(?:\n[^\n#]+)*))?'

matches = re.finditer(tech_pattern, content, re.MULTILINE)

technicians_data = []
for match in matches:
    number = match.group(1)
    display_name = match.group(2).strip()
    user_id = match.group(3).strip()
    headline = match.group(4).strip()
    service = match.group(5).strip() if match.group(5) else None
    rating = float(match.group(6))
    reviews_count = int(match.group(7))
    completed_jobs = int(match.group(8))
    hourly_rate = float(match.group(9))
    locations_str = match.group(10).strip() if match.group(10) else ""
    languages_str = match.group(11).strip() if match.group(11) else ""
    badges_str = match.group(12).strip() if match.group(12) else ""
    gig = match.group(13).strip() if match.group(13) else "None"
    availability_str = match.group(14).strip() if match.group(14) else ""
    
    # Extract years of experience from headline
    exp_match = re.search(r'(\d+)\s+yrs?\s+experience', headline)
    years_exp = int(exp_match.group(1)) if exp_match else None
    
    # Insert technician
    cursor.execute('''
        INSERT OR IGNORE INTO technicians 
        (user_id, display_name, headline, years_experience, hourly_rate_inr, 
         rating, reviews_count, completed_jobs)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ''', (user_id, display_name, headline, years_exp, hourly_rate, 
          rating, reviews_count, completed_jobs))
    
    technicians_data.append({
        'user_id': user_id,
        'display_name': display_name,
        'service': service,
        'rating': rating,
        'reviews_count': reviews_count,
        'completed_jobs': completed_jobs,
        'hourly_rate': hourly_rate
    })
    
    # Insert service
    if service:
        cursor.execute('INSERT INTO services (technician_id, category) VALUES (?, ?)',
                      (user_id, service))
    
    # Insert locations
    if locations_str:
        locations = [loc.strip() for loc in locations_str.split(',')]
        for loc in locations:
            cursor.execute('INSERT INTO locations (technician_id, name) VALUES (?, ?)',
                          (user_id, loc))
    
    # Insert languages
    if languages_str:
        languages = [lang.strip() for lang in languages_str.split(',')]
        for lang in languages:
            cursor.execute('INSERT INTO languages (technician_id, language) VALUES (?, ?)',
                          (user_id, lang))
    
    # Insert badges
    if badges_str:
        badges = [badge.strip() for badge in badges_str.split(',')]
        for badge in badges:
            cursor.execute('INSERT INTO verification_badges (technician_id, badge_type) VALUES (?, ?)',
                          (user_id, badge))
    
    # Insert availability
    if availability_str:
        # Parse availability - handle both inline and list formats
        avail_lines = availability_str.replace(';', '\n').split('\n')
        for line in avail_lines:
            line = line.strip()
            if not line or line.startswith('•') or line.startswith('-'):
                line = line.lstrip('•-').strip()
            if ':' in line:
                day_match = re.match(r'(Mon|Tue|Wed|Thu|Fri|Sat|Sun):\s*(.+)', line)
                if day_match:
                    day = day_match.group(1)
                    slots = day_match.group(2).strip()
                    if slots and slots.lower() != 'off':
                        cursor.execute('INSERT INTO availability (technician_id, day_of_week, time_slots) VALUES (?, ?, ?)',
                                      (user_id, day, slots))

# Create indexes
cursor.execute('CREATE INDEX IF NOT EXISTS idx_services_category ON services(category)')
cursor.execute('CREATE INDEX IF NOT EXISTS idx_technicians_user_id ON technicians(user_id)')
cursor.execute('CREATE INDEX IF NOT EXISTS idx_locations_name ON locations(name)')
cursor.execute('CREATE INDEX IF NOT EXISTS idx_services_tech_id ON services(technician_id)')
cursor.execute('CREATE INDEX IF NOT EXISTS idx_technicians_rating ON technicians(rating DESC)')

conn.commit()

# Generate statistics
cursor.execute('SELECT COUNT(*) FROM technicians')
total_techs = cursor.fetchone()[0]

cursor.execute('''
    SELECT category, COUNT(*) as count 
    FROM services 
    GROUP BY category 
    ORDER BY count DESC
''')
service_counts = cursor.fetchall()

cursor.execute('''
    SELECT user_id, display_name, rating, reviews_count, completed_jobs, hourly_rate_inr
    FROM technicians 
    ORDER BY rating DESC, reviews_count DESC
    LIMIT 5
''')
top_techs = cursor.fetchall()

print(f"✅ Database created successfully: {db_path}")
print(f"\n📊 SUMMARY:")
print(f"Total technicians: {total_techs}")
print(f"\nTechnicians per service:")
for service, count in service_counts:
    print(f"  - {service}: {count}")

print(f"\n🌟 Top 5 Technicians (sample):")
for i, tech in enumerate(top_techs, 1):
    print(f"{i}. {tech[1]} (ID: {tech[0]})")
    print(f"   Rating: {tech[2]} ⭐ | Reviews: {tech[3]} | Jobs: {tech[4]} | Rate: ₹{tech[5]}/hr")

print(f"\n💡 EXAMPLE SQL QUERIES:")
print(f"\n1. Search by service (Electrical):")
print(f"   SELECT t.display_name, t.rating, t.hourly_rate_inr")
print(f"   FROM technicians t")
print(f"   JOIN services s ON t.user_id = s.technician_id")
print(f"   WHERE s.category = 'Electrical'")
print(f"   ORDER BY t.rating DESC LIMIT 10;")

print(f"\n2. Top-rated technicians (rating >= 4.5):")
print(f"   SELECT display_name, rating, reviews_count, completed_jobs")
print(f"   FROM technicians")
print(f"   WHERE rating >= 4.5")
print(f"   ORDER BY rating DESC, reviews_count DESC LIMIT 10;")

print(f"\n3. Find technicians in specific location (Hinjewadi):")
print(f"   SELECT DISTINCT t.display_name, t.rating, l.name as location")
print(f"   FROM technicians t")
print(f"   JOIN locations l ON t.user_id = l.technician_id")
print(f"   WHERE l.name = 'Hinjewadi'")
print(f"   ORDER BY t.rating DESC;")

print(f"\n4. Technicians available on Monday:")
print(f"   SELECT DISTINCT t.display_name, t.rating, a.time_slots")
print(f"   FROM technicians t")
print(f"   JOIN availability a ON t.user_id = a.technician_id")
print(f"   WHERE a.day_of_week = 'Mon'")
print(f"   ORDER BY t.rating DESC LIMIT 10;")

print(f"\n5. Most experienced technicians by service:")
print(f"   SELECT t.display_name, s.category, t.years_experience, t.rating")
print(f"   FROM technicians t")
print(f"   JOIN services s ON t.user_id = s.technician_id")
print(f"   WHERE s.category = 'Plumbing'")
print(f"   ORDER BY t.years_experience DESC, t.rating DESC LIMIT 10;")

conn.close()
print(f"\n✅ Database file: {db_path}")
