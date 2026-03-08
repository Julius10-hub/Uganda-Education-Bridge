<?php
/**
 * Bursaries API - Uganda Education Bridge
 * PHP Backend
 * 
 * GET    /api/bursaries/index.php          - Get all bursaries
 * GET    /api/bursaries/index.php?id=1     - Get single bursary
 * POST   /api/bursaries/index.php          - Create bursary
 * PUT    /api/bursaries/index.php          - Update bursary
 * DELETE /api/bursaries/index.php?id=1     - Delete bursary
 */

require_once __DIR__ . '/../../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = getJsonInput();

$id = $_GET['id'] ?? null;

switch ($method) {
    case 'GET':
        getBursaries($id);
        break;
    case 'POST':
        if ($id) {
            updateBursary($id, $input);
        } else {
            createBursary($input);
        }
        break;
    case 'PUT':
        updateBursary($id, $input);
        break;
    case 'DELETE':
        deleteBursary($id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

function getBursaries($id = null) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    try {
        if ($id) {
            $stmt = $pdo->prepare("SELECT * FROM bursaries WHERE id = ?");
            $stmt->execute([$id]);
            $bursary = $stmt->fetch();
            
            if (!$bursary) {
                jsonResponse(['error' => 'Bursary not found'], 404);
            }
            
            jsonResponse($bursary);
        } else {
            $stmt = $pdo->query("SELECT * FROM bursaries WHERE status = 'active' ORDER BY created_at DESC");
            $bursaries = $stmt->fetchAll();
            jsonResponse($bursaries);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function createBursary($data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    // Map frontend fields to database fields
    $name = $data['title'] ?? $data['name'] ?? '';
    $provider = $data['organization'] ?? $data['provider'] ?? '';
    $amount = $data['amount'] ?? '';
    $deadline = $data['deadline'] ?? '';
    $eligibility = $data['eligibility'] ?? '';
    $requirements = $data['requirements'] ?? '';
    $applicationLink = $data['application_link'] ?? $data['applicationLink'] ?? '';
    $description = $data['description'] ?? '';
    $contactEmail = $data['contact_email'] ?? $data['contactEmail'] ?? '';
    
    // Validate required fields
    if (empty($name)) {
        jsonResponse(['error' => "Field 'title' or 'name' is required"], 400);
    }
    if (empty($provider)) {
        jsonResponse(['error' => "Field 'organization' or 'provider' is required"], 400);
    }
    if (empty($amount)) {
        jsonResponse(['error' => "Field 'amount' is required"], 400);
    }
    if (empty($deadline)) {
        jsonResponse(['error' => "Field 'deadline' is required"], 400);
    }
    if (empty($eligibility)) {
        jsonResponse(['error' => "Field 'eligibility' is required"], 400);
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO bursaries (name, provider, amount, deadline, eligibility, requirements, application_link, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())
        ");
        
        $stmt->execute([
            sanitize($name),
            sanitize($provider),
            sanitize($amount),
            sanitize($deadline),
            sanitize($eligibility),
            sanitize($requirements),
            sanitize($applicationLink)
        ]);
        
        $id = $pdo->lastInsertId();
        
        jsonResponse([
            'message' => 'Bursary created successfully',
            'id' => $id
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function updateBursary($id, $data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'Bursary ID is required'], 400);
    }
    
    try {
        $fields = [];
        $values = [];
        
        $allowedFields = ['name', 'provider', 'amount', 'deadline', 'eligibility', 'requirements', 'application_link', 'status'];
        
        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $fields[] = "$field = ?";
                $values[] = sanitize($data[$field]);
            }
        }
        
        if (empty($fields)) {
            jsonResponse(['error' => 'No fields to update'], 400);
        }
        
        $values[] = $id;
        
        $sql = "UPDATE bursaries SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($values);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'Bursary not found'], 404);
        }
        
        jsonResponse(['message' => 'Bursary updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function deleteBursary($id) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'Bursary ID is required'], 400);
    }
    
    try {
        $stmt = $pdo->prepare("UPDATE bursaries SET status = 'deleted', updated_at = NOW() WHERE id = ?");
        $stmt->execute([$id]);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'Bursary not found'], 404);
        }
        
        jsonResponse(['message' => 'Bursary deleted successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}
