-- Uganda Education Bridge - MySQL Database Schema
-- PHP Backend

-- Create database
CREATE DATABASE IF NOT EXISTS uganda_education_bridge CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE uganda_education_bridge;

-- ========================================
-- Schools Table
-- ========================================
CREATE TABLE IF NOT EXISTS schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    rating DECIMAL(3,1) DEFAULT 0,
    image TEXT,
    description TEXT,
    phone VARCHAR(50),
    email VARCHAR(255),
    address TEXT,
    founded VARCHAR(20),
    students VARCHAR(50),
    facilities JSON,
    status VARCHAR(20) DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_district (district)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Bursaries Table
-- ========================================
CREATE TABLE IF NOT EXISTS bursaries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    provider VARCHAR(255) NOT NULL,
    amount VARCHAR(100) NOT NULL,
    deadline VARCHAR(50) NOT NULL,
    eligibility TEXT NOT NULL,
    requirements TEXT,
    application_link VARCHAR(500),
    status VARCHAR(20) DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_deadline (deadline)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Jobs Table
-- ========================================
CREATE TABLE IF NOT EXISTS jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    organization VARCHAR(255) NOT NULL,
    location VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL,
    deadline VARCHAR(50) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_location (location)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Activities Table
-- ========================================
CREATE TABLE IF NOT EXISTS activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    date VARCHAR(50) NOT NULL,
    month VARCHAR(20) NOT NULL,
    location VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    image TEXT,
    status VARCHAR(20) DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_month (month)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Users Table (for admin authentication)
-- ========================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'admin',
    status VARCHAR(20) DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Agents Table (Education Agents)
-- ========================================
CREATE TABLE IF NOT EXISTS agents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    location VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    services TEXT,
    description TEXT,
    photo TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    verified BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_location (location)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Suggestions Table (User Feedback)
-- ========================================
CREATE TABLE IF NOT EXISTS suggestions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'new',
    reply TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Past Papers Table (E-Library)
-- ========================================
CREATE TABLE IF NOT EXISTS papers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    subject VARCHAR(255) NOT NULL,
    level VARCHAR(100) NOT NULL,
    year VARCHAR(10) NOT NULL,
    exam_body VARCHAR(100),
    term VARCHAR(50),
    file_url TEXT NOT NULL,
    download_count INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_level (level),
    INDEX idx_subject (subject),
    INDEX idx_year (year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Market Items Table (Education Products/Services)
-- ========================================
CREATE TABLE IF NOT EXISTS market_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price VARCHAR(50) NOT NULL,
    seller_name VARCHAR(255),
    seller_contact VARCHAR(100),
    location VARCHAR(100) NOT NULL,
    description TEXT,
    image TEXT,
    status VARCHAR(20) DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_location (location)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Insert sample admin user (password: admin123)
-- ========================================
INSERT INTO users (email, password, name, role) 
VALUES ('admin@ugandaeducationbridge.ug', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrator', 'admin')
ON DUPLICATE KEY UPDATE name = 'Administrator';

-- ========================================
-- Insert sample schools data
-- ========================================
INSERT INTO schools (name, category, district, rating, image, description, phone, email, address, founded, students, facilities) VALUES
('Kampala High School', 'Secondary', 'Kampala', 4.8, '/images/gallery/pri 1.jpg', 'Premier secondary school in Uganda\'s capital city offering quality education.', '+256-414-123456', 'info@kampalahigh.edu.ug', 'Kampala Road, Kampala', '1954', '1,200', '["Library", "Science Lab", "Sports Field", "Computer Lab"]'),
('St. Henry\'s College Kitovu', 'Secondary', 'Masaka', 4.6, '/images/gallery/sec 2.jpg', 'Renowned Catholic secondary school with excellent academic standards.', '+256-761-234567', 'admin@shckitovu.sc.ug', 'Kitovu, Masaka', '1925', '800', '["Chapel", "Library", "Sports Ground", "Science Labs"]'),
('Nairobi School Uganda', 'Primary', 'Entebbe', 4.7, '/images/gallery/pri 2.jpg', 'Leading primary school in Central Uganda with modern curriculum.', '+256-412-345678', 'info@nairobischool.ac.ug', 'Entebbe Road, Entebbe', '1980', '650', '["Swimming Pool", "Playground", "Music Room", "Library"]');

-- ========================================
-- Insert sample bursaries data
-- ========================================
INSERT INTO bursaries (name, provider, amount, deadline, eligibility, requirements, application_link) VALUES
('Uganda Government Bursary', 'Ministry of Education', 'UGX 1,500,000', '2024-12-31', 'Students from disadvantaged backgrounds in P7 and S4', 'Primary school certificate, Parents ID, Income proof', 'https://www.education.go.ug/bursaries'),
('MTN Foundation Scholarship', 'MTN Uganda', 'UGX 2,000,000', '2025-01-15', 'S5 and S6 students with excellent academics', 'Academic transcripts, Recommendation letter', 'https://mtn.co.ug/scholarship'),
('Airtel Africa Scholarship', 'Airtel Uganda', 'UGX 1,800,000', '2025-02-28', 'S4-S6 students in government schools', 'Birth certificate, Academic records', 'https://airtel.co.ug/scholarship');

-- ========================================
-- Insert sample jobs data
-- ========================================
INSERT INTO jobs (title, organization, location, category, deadline, description) VALUES
('Mathematics Teacher', 'Kampala High School', 'Kampala', 'Teaching', '2024-12-31', 'We are seeking a qualified Mathematics teacher for S1-S6 students.'),
('School Administrator', 'St. Henry\'s College', 'Masaka', 'Administration', '2024-12-15', 'Experienced school administrator to manage daily operations.'),
('IT Coordinator', 'Nairobi School Uganda', 'Entebbe', 'Technical', '2024-12-20', 'Manage IT infrastructure and digital learning resources.'),
('Guidance Counselor', 'Elite Academy', 'Jinja', 'Support Staff', '2025-01-10', 'Provide career and academic guidance to students.');

-- ========================================
-- Insert sample activities data
-- ========================================
INSERT INTO activities (title, date, month, location, description, category, image) VALUES
('Annual School Sports Day', '2025-03-15', 'March', 'Kampala', 'Major athletics and sports competition across all schools.', 'School Activities', '/images/gallery/activity.jpg'),
('National Science Fair', '2025-03-10', 'March', 'Entebbe', 'Display of innovative science projects by students.', 'Competitions', '/images/gallery/it 1.jpg'),
('Education Conference 2025', '2025-04-20', 'April', 'Kampala', 'Annual conference for educators and administrators.', 'Workshops', '/images/gallery/student1.jpg'),
('Inter-School Debate Championship', '2025-04-15', 'April', 'Masaka', 'Inter-school debate competition for secondary students.', 'Competitions', '/images/gallery/student2.jpg');

-- ========================================
-- Insert sample agents data
-- ========================================
INSERT INTO agents (name, company, location, email, phone, services, description, status, verified) VALUES
('Global Education Consultants', 'GEC Africa', 'Kampala', 'info@gecafrica.com', '+256-414-123456', 'Study Abroad, Visa Assistance', 'Leading education agency helping students study abroad.', 'active', TRUE),
('Uganda Education Link', 'UEL', 'Jinja', 'contact@ueluganda.org', '+256-434-234567', 'School Placement, University Admissions', 'Connecting students with quality schools in Uganda.', 'active', TRUE),
('East Africa Student Services', 'EASS', 'Entebbe', 'admissions@eass.co.ug', '+256-412-345678', 'Career Counseling, Placement', 'Professional education consulting services.', 'active', FALSE);

-- ========================================
-- Insert sample suggestions data
-- ========================================
INSERT INTO suggestions (name, email, message, status) VALUES
('John Doe', 'john@example.com', 'Please add more vocational schools to the directory.', 'new'),
('Sarah Muwanga', 'sarah.m@email.ug', 'Great platform! Could you add a feature to save favorite schools?', 'read'),
('Michael Ochieng', 'mike.ochieng@mail.com', 'The bursary filter is very helpful. Thank you!', 'replied');

-- ========================================
-- Insert sample past papers data
-- ========================================
INSERT INTO papers (subject, level, year, exam_body, term, file_url, download_count) VALUES
('Mathematics', 'Primary', '2023', 'UNEB', 'Term 1', '/papers/math_pri_2023_t1.pdf', 150),
('English', 'Primary', '2023', 'UNEB', 'Term 1', '/papers/eng_pri_2023_t1.pdf', 120),
('Mathematics', 'Secondary', '2023', 'UNEB', 'Term 1', '/papers/math_sec_2023_t1.pdf', 200),
('Physics', 'Secondary', '2023', 'UNEB', 'Term 1', '/papers/phys_sec_2023_t1.pdf', 180),
('Biology', 'Secondary', '2023', 'UNEB', 'Term 1', '/papers/bio_sec_2023_t1.pdf', 165),
('Chemistry', 'Secondary', '2023', 'UNEB', 'Term 1', '/papers/chem_sec_2023_t1.pdf', 170);

-- ========================================
-- Insert sample market items data
-- ========================================
INSERT INTO market_items (title, category, price, seller_name, seller_contact, location, description) VALUES
('Mathematics Textbook S4', 'Books', 'UGX 25,000', 'John Books', '+256-701-111111', 'Kampala', 'New S4 mathematics textbook'),
('Science Lab Equipment Set', 'Equipment', 'UGX 150,000', 'Lab Supplies Uganda', '+256-702-222222', 'Kampala', 'Complete primary science lab kit'),
('School Uniform - Girls', 'Uniforms', 'UGX 35,000', 'Uniform Center', '+256-703-333333', 'Jinja', 'Quality girls school uniform'),
('Physics Calculator', 'Electronics', 'UGX 45,000', 'Tech Shop', '+256-704-444444', 'Entebbe', 'Scientific calculator for secondary students');
