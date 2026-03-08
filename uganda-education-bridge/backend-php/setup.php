<?php
/**
 * Database Setup Script for Uganda Education Bridge
 * 
 * This script creates the database and tables for the PHP backend.
 * 
 * Usage: php setup.php
 * 
 * Or access via browser: http://localhost:8000/setup.php
 */

// Database credentials - UPDATE THESE TO MATCH YOUR MYSQL SETUP
$dbHost = $argv[1] ?? getenv('DB_HOST') ?: 'localhost';
$dbUser = $argv[2] ?? getenv('DB_USER') ?: 'root';
$dbPass = $argv[3] ?? getenv('DB_PASS') ?: '';
$dbName = 'uganda_education_bridge';

echo "==================================================\n";
echo "Uganda Education Bridge - Database Setup\n";
echo "==================================================\n\n";

echo "Connecting to MySQL server...\n";

try {
    $pdo = new PDO("mysql:host=$dbHost", $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);
    echo "✓ Connected to MySQL server\n\n";
} catch (PDOException $e) {
    die("✗ Failed to connect to MySQL: " . $e->getMessage() . "\n");
}

// Create database
echo "Creating database '$dbName'...\n";
try {
    $pdo->exec("CREATE DATABASE IF NOT EXISTS $dbName CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    echo "✓ Database created/verified\n\n";
} catch (PDOException $e) {
    die("✗ Failed to create database: " . $e->getMessage() . "\n");
}

// Select database
$pdo->exec("USE $dbName");

// Create schools table
echo "Creating 'schools' table...\n";
$pdo->exec("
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
");
echo "✓ Schools table created\n";

// Create bursaries table
echo "Creating 'bursaries' table...\n";
$pdo->exec("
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
");
echo "✓ Bursaries table created\n";

// Create jobs table
echo "Creating 'jobs' table...\n";
$pdo->exec("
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
");
echo "✓ Jobs table created\n";

// Create activities table
echo "Creating 'activities' table...\n";
$pdo->exec("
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
");
echo "✓ Activities table created\n";

// Create users table
echo "Creating 'users' table...\n";
$pdo->exec("
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255),
        role VARCHAR(50) DEFAULT 'admin',
        status VARCHAR(20) DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
");
echo "✓ Users table created\n";

// Insert sample admin user (password: admin123)
echo "Inserting sample admin user...\n";
$hashedPassword = password_hash('admin123', PASSWORD_DEFAULT);
$pdo->exec("
    INSERT INTO users (email, password, name, role) 
    VALUES ('admin@ugandaeducationbridge.ug', '$hashedPassword', 'Administrator', 'admin')
    ON DUPLICATE KEY UPDATE name = 'Administrator'
");
echo "✓ Admin user created (email: admin@ugandaeducationbridge.ug, password: admin123)\n";

// Insert sample schools
echo "Inserting sample schools...\n";
$pdo->exec("
    INSERT INTO schools (name, category, district, rating, image, description, phone, email, address, founded, students, facilities) VALUES
    ('Kampala High School', 'Secondary', 'Kampala', 4.8, '/images/gallery/pri 1.jpg', 'Premier secondary school in Uganda''s capital city offering quality education.', '+256-414-123456', 'info@kampalahigh.edu.ug', 'Kampala Road, Kampala', '1954', '1,200', '[\"Library\", \"Science Lab\", \"Sports Field\", \"Computer Lab\"]'),
    ('St. Henry''s College Kitovu', 'Secondary', 'Masaka', 4.6, '/images/gallery/sec 2.jpg', 'Renowned Catholic secondary school with excellent academic standards.', '+256-761-234567', 'admin@shckitovu.sc.ug', 'Kitovu, Masaka', '1925', '800', '[\"Chapel\", \"Library\", \"Sports Ground\", \"Science Labs\"]'),
    ('Nairobi School Uganda', 'Primary', 'Entebbe', 4.7, '/images/gallery/pri 2.jpg', 'Leading primary school in Central Uganda with modern curriculum.', '+256-412-345678', 'info@nairobischool.ac.ug', 'Entebbe Road, Entebbe', '1980', '650', '[\"Swimming Pool\", \"Playground\", \"Music Room\", \"Library\"]')
");
echo "✓ Sample schools inserted\n";

// Insert sample bursaries
echo "Inserting sample bursaries...\n";
$pdo->exec("
    INSERT INTO bursaries (name, provider, amount, deadline, eligibility, requirements, application_link) VALUES
    ('Uganda Government Bursary', 'Ministry of Education', 'UGX 1,500,000', '2024-12-31', 'Students from disadvantaged backgrounds in P7 and S4', 'Primary school certificate, Parents ID, Income proof', 'https://www.education.go.ug/bursaries'),
    ('MTN Foundation Scholarship', 'MTN Uganda', 'UGX 2,000,000', '2025-01-15', 'S5 and S6 students with excellent academics', 'Academic transcripts, Recommendation letter', 'https://mtn.co.ug/scholarship'),
    ('Airtel Africa Scholarship', 'Airtel Uganda', 'UGX 1,800,000', '2025-02-28', 'S4-S6 students in government schools', 'Birth certificate, Academic records', 'https://airtel.co.ug/scholarship')
");
echo "✓ Sample bursaries inserted\n";

// Insert sample jobs
echo "Inserting sample jobs...\n";
$pdo->exec("
    INSERT INTO jobs (title, organization, location, category, deadline, description) VALUES
    ('Mathematics Teacher', 'Kampala High School', 'Kampala', 'Teaching', '2024-12-31', 'We are seeking a qualified Mathematics teacher for S1-S6 students.'),
    ('School Administrator', 'St. Henry''s College', 'Masaka', 'Administration', '2024-12-15', 'Experienced school administrator to manage daily operations.'),
    ('IT Coordinator', 'Nairobi School Uganda', 'Entebbe', 'Technical', '2024-12-20', 'Manage IT infrastructure and digital learning resources.'),
    ('Guidance Counselor', 'Elite Academy', 'Jinja', 'Support Staff', '2025-01-10', 'Provide career and academic guidance to students.')
");
echo "✓ Sample jobs inserted\n";

// Insert sample activities
echo "Inserting sample activities...\n";
$pdo->exec("
    INSERT INTO activities (title, date, month, location, description, category, image) VALUES
    ('Annual School Sports Day', '2025-03-15', 'March', 'Kampala', 'Major athletics and sports competition across all schools.', 'School Activities', '/images/gallery/activity.jpg'),
    ('National Science Fair', '2025-03-10', 'March', 'Entebbe', 'Display of innovative science projects by students.', 'Competitions', '/images/gallery/it 1.jpg'),
    ('Education Conference 2025', '2025-04-20', 'April', 'Kampala', 'Annual conference for educators and administrators.', 'Workshops', '/images/gallery/student1.jpg'),
    ('Inter-School Debate Championship', '2025-04-15', 'April', 'Masaka', 'Inter-school debate competition for secondary students.', 'Competitions', '/images/gallery/student2.jpg')
");
echo "✓ Sample activities inserted\n";

echo "\n==================================================\n";
echo "✓ Database setup completed successfully!\n";
echo "==================================================\n\n";
echo "Next steps:\n";
echo "1. Start the PHP built-in server:\n";
echo "   cd backend-php\n";
echo "   php -S localhost:8000\n\n";
echo "2. Update config.php with your database credentials if needed.\n\n";
echo "3. Access the API at http://localhost:8000/api/\n";
echo "   - Schools: http://localhost:8000/api/schools/\n";
echo "   - Bursaries: http://localhost:8000/api/bursaries/\n";
echo "   - Jobs: http://localhost:8000/api/jobs/\n";
echo "   - Activities: http://localhost:8000/api/activities/\n\n";
echo "4. Default admin login:\n";
echo "   Email: admin@ugandaeducationbridge.ug\n";
echo "   Password: admin123\n\n";
