<?php
/**
 * Login API - Uganda Education Bridge
 * PHP Backend
 * 
 * POST /api/auth/login - User login
 */

require_once __DIR__ . '/../../../config.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$input = getJsonInput();
$email = $input['email'] ?? '';
$password = $input['password'] ?? '';

if (empty($email) || empty($password)) {
    jsonResponse(['error' => 'Email and password are required'], 400);
}

$pdo = getDB();

if (!$pdo) {
    jsonResponse(['error' => 'Database connection failed'], 500);
}

try {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? AND status = 'active'");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if (!$user) {
        jsonResponse(['error' => 'Invalid email or password'], 401);
    }
    
    // Verify password
    if (!password_verify($password, $user['password'])) {
        jsonResponse(['error' => 'Invalid email or password'], 401);
    }
    
    // Update last login
    $updateStmt = $pdo->prepare("UPDATE users SET updated_at = NOW() WHERE id = ?");
    $updateStmt->execute([$user['id']]);
    
    // Return user data (without password)
    unset($user['password']);
    
    jsonResponse([
        'message' => 'Login successful',
        'user' => $user,
        'token' => base64_encode($user['id'] . ':' . time())
    ]);
    
} catch (PDOException $e) {
    jsonResponse(['error' => $e->getMessage()], 500);
}
