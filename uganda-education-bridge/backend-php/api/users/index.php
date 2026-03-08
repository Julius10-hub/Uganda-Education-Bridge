<?php
/**
 * Users API - Uganda Education Bridge
 * PHP Backend
 * 
 * GET    /api/users/index.php          - Get all users
 * GET    /api/users/index.php?id=1     - Get single user
 * POST   /api/users/index.php          - Create user
 * PUT    /api/users/index.php          - Update user
 * DELETE /api/users/index.php?id=1     - Delete user
 */

require_once __DIR__ . '/../../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = getJsonInput();
$id = $_GET['id'] ?? null;

switch ($method) {
    case 'GET':
        getUsers($id);
        break;
    case 'POST':
        if ($id) {
            updateUser($id, $input);
        } else {
            createUser($input);
        }
        break;
    case 'PUT':
        updateUser($id, $input);
        break;
    case 'DELETE':
        deleteUser($id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

function getUsers($id = null) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    try {
        if ($id) {
            $stmt = $pdo->prepare("SELECT id, email, name, role, status, created_at, updated_at FROM users WHERE id = ?");
            $stmt->execute([$id]);
            $user = $stmt->fetch();
            
            if (!$user) {
                jsonResponse(['error' => 'User not found'], 404);
            }
            
            jsonResponse($user);
        } else {
            $stmt = $pdo->query("SELECT id, email, name, role, status, created_at, updated_at FROM users WHERE status = 'active' ORDER BY created_at DESC");
            $users = $stmt->fetchAll();
            jsonResponse($users);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function createUser($data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    $required = ['email', 'password'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }
    
    try {
        // Check if email already exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$data['email']]);
        
        if ($stmt->fetch()) {
            jsonResponse(['error' => 'Email already exists'], 400);
        }
        
        $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);
        
        $stmt = $pdo->prepare("
            INSERT INTO users (email, password, name, role, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, 'active', NOW(), NOW())
        ");
        
        $stmt->execute([
            sanitize($data['email']),
            $hashedPassword,
            $data['name'] ?? null,
            $data['role'] ?? 'user'
        ]);
        
        $id = $pdo->lastInsertId();
        
        jsonResponse([
            'message' => 'User created successfully',
            'id' => $id
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function updateUser($id, $data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'User ID is required'], 400);
    }
    
    try {
        $fields = [];
        $values = [];
        
        $allowedFields = ['email', 'name', 'role', 'status'];
        
        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $fields[] = "$field = ?";
                $values[] = sanitize($data[$field]);
            }
        }
        
        // Handle password update
        if (isset($data['password']) && !empty($data['password'])) {
            $fields[] = "password = ?";
            $values[] = password_hash($data['password'], PASSWORD_DEFAULT);
        }
        
        if (empty($fields)) {
            jsonResponse(['error' => 'No fields to update'], 400);
        }
        
        $values[] = $id;
        
        $sql = "UPDATE users SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($values);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'User not found'], 404);
        }
        
        jsonResponse(['message' => 'User updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function deleteUser($id) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'User ID is required'], 400);
    }
    
    try {
        // Soft delete - just update status
        $stmt = $pdo->prepare("UPDATE users SET status = 'deleted', updated_at = NOW() WHERE id = ?");
        $stmt->execute([$id]);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'User not found'], 404);
        }
        
        jsonResponse(['message' => 'User deleted successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}
