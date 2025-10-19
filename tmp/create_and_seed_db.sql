-- Create tables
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

-- Sample data (first 5 technicians from document as example)
-- Electrical technicians
INSERT INTO technicians VALUES ('tech_electrical_001', 'Priya Sharma', 'Electrical Specialist — 8 yrs experience', NULL, 8, 271.0, 4.7, 135, 477, NULL, CURRENT_TIMESTAMP);
INSERT INTO services (technician_id, category) VALUES ('tech_electrical_001', 'Electrical');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_001', 'Hadapsar');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_001', 'Hinjewadi');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_001', 'Baner');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_001', 'Marathi');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_001', 'Telugu');

INSERT INTO technicians VALUES ('tech_electrical_002', 'Ravi Saxena', 'Electrical Specialist — 5 yrs experience', NULL, 5, 240.0, 4.51, 508, 795, NULL, CURRENT_TIMESTAMP);
INSERT INTO services (technician_id, category) VALUES ('tech_electrical_002', 'Electrical');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_002', 'Hinjewadi');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_002', 'Pimpri');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_002', 'Lonavala');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_002', 'Marathi');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_002', 'English');

INSERT INTO technicians VALUES ('tech_electrical_003', 'Pooja Patil', 'Electrical Specialist — 12 yrs experience', NULL, 12, 233.0, 4.76, 215, 568, NULL, CURRENT_TIMESTAMP);
INSERT INTO services (technician_id, category) VALUES ('tech_electrical_003', 'Electrical');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_003', 'Shivajinagar');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_003', 'Kondhwa');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_003', 'Nigdi');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_003', 'Telugu');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_003', 'Tamil');
INSERT INTO verification_badges (technician_id, badge_type) VALUES ('tech_electrical_003', 'id_verified');
INSERT INTO verification_badges (technician_id, badge_type) VALUES ('tech_electrical_003', 'certified');

INSERT INTO technicians VALUES ('tech_electrical_004', 'Kriti Naik', 'Electrical Specialist — 3 yrs experience', NULL, 3, 548.0, 4.92, 450, 43, NULL, CURRENT_TIMESTAMP);
INSERT INTO services (technician_id, category) VALUES ('tech_electrical_004', 'Electrical');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_004', 'Hadapsar');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_004', 'Hinjewadi');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_004', 'Kharadi');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_004', 'English');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_004', 'Marathi');
INSERT INTO verification_badges (technician_id, badge_type) VALUES ('tech_electrical_004', 'id_verified');
INSERT INTO verification_badges (technician_id, badge_type) VALUES ('tech_electrical_004', 'insured');

INSERT INTO technicians VALUES ('tech_electrical_005', 'Varun Kapoor', 'Electrical Specialist — 4 yrs experience', NULL, 4, 240.0, 4.06, 459, 1181, NULL, CURRENT_TIMESTAMP);
INSERT INTO services (technician_id, category) VALUES ('tech_electrical_005', 'Electrical');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_005', 'Baner');
INSERT INTO locations (technician_id, name) VALUES ('tech_electrical_005', 'Hinjewadi');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_005', 'English');
INSERT INTO languages (technician_id, language) VALUES ('tech_electrical_005', 'Telugu');

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_technicians_user_id ON technicians(user_id);
CREATE INDEX IF NOT EXISTS idx_locations_name ON locations(name);
CREATE INDEX IF NOT EXISTS idx_services_tech_id ON services(technician_id);
CREATE INDEX IF NOT EXISTS idx_technicians_rating ON technicians(rating DESC);
