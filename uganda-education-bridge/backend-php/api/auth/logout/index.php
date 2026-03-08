<?php
/**
 * Logout API - Uganda Education Bridge
 * PHP Backend
 * 
 * POST /api/auth/logout - User logout
 */

require_once __DIR__ . '/../../../config.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

// For simple token-based auth, logout is handled client-side
// In a more complex system, you might want to invalidate the token server-side

jsonResponse(['message' => 'Logout successful']);
