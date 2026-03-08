<?php
/**
 * Register API - Uganda Education Bridge
 * PHP Backend
 * 
 * POST /api/auth/register - User registration
 */

require_once __DIR__ . '/../../../config.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$input = getJsonInput();
$email = $input['email'] ?? '';
$password = $input['password'] ?? '';
$name = $input['name'] ?? '';

if (empty($email) || empty($password)) {
    jsonResponse(['error' => 'Email and password are required'], 400);
}

if (strlen($password) < 6) {
    jsonResponse(['error' => 'Password must be at least 6 characters'], 400);
}

$pdo = getDB();

if (!$pdo) {
    jsonResponse(['error' => 'Database connection failed'], 500);
}

try {
    // Check if user already exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    
    if ($stmt->fetch()) {
        jsonResponse(['error' => 'Email already registered'], 400);
    }
    
    // Hash password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    
    // Insert new user
    $insertStmt = $pdo->prepare("
        INSERT INTO users (email, password, name, role, status, created_at, updated_at)
        VALUES (?, ?, ?, 'admin', 'active', NOW(), NOW())
    ");
    
    $insertStmt->execute([
        sanitize($email),
        $hashedPassword,
        sanitize($name) ?? 'User'
    ]);
    
    $userId = $pdo->lastInsertId();
    
    jsonResponse([
        'message' => 'Registration successful',
        'user' => [
            'id' => $userId,
            'email' => $email,
            'name' => $name ?? 'User',
            'role' => 'admin'
        ]
    ], 201);
    
} catch (PDOException $e) {
    jsonResponse(['error' => $e->getMessage()], 500);
}
