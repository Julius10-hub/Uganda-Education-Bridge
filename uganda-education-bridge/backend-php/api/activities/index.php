<?php
/**
 * Activities API - Uganda Education Bridge
 * PHP Backend
 * 
 * GET    /api/activities/index.php          - Get all activities
 * GET    /api/activities/index.php?id=1     - Get single activity
 * POST   /api/activities/index.php          - Create activity
 * PUT    /api/activities/index.php          - Update activity
 * DELETE /api/activities/index.php?id=1     - Delete activity
 */

require_once __DIR__ . '/../../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = getJsonInput();

$id = $_GET['id'] ?? null;

switch ($method) {
    case 'GET':
        getActivities($id);
        break;
    case 'POST':
        if ($id) {
            updateActivity($id, $input);
        } else {
            createActivity($input);
        }
        break;
    case 'PUT':
        updateActivity($id, $input);
        break;
    case 'DELETE':
        deleteActivity($id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

function getActivities($id = null) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    try {
        if ($id) {
            $stmt = $pdo->prepare("SELECT * FROM activities WHERE id = ?");
            $stmt->execute([$id]);
            $activity = $stmt->fetch();
            
            if (!$activity) {
                jsonResponse(['error' => 'Activity not found'], 404);
            }
            
            jsonResponse($activity);
        } else {
            $stmt = $pdo->query("SELECT * FROM activities WHERE status = 'active' ORDER BY date ASC");
            $activities = $stmt->fetchAll();
            jsonResponse($activities);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function createActivity($data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    $required = ['title', 'date', 'month', 'location', 'category'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO activities (title, date, month, location, description, category, image, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())
        ");
        
        $stmt->execute([
            sanitize($data['title']),
            sanitize($data['date']),
            sanitize($data['month']),
            sanitize($data['location']),
            $data['description'] ?? null,
            sanitize($data['category']),
            $data['image'] ?? null
        ]);
        
        $id = $pdo->lastInsertId();
        
        jsonResponse([
            'message' => 'Activity created successfully',
            'id' => $id
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function updateActivity($id, $data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'Activity ID is required'], 400);
    }
    
    try {
        $fields = [];
        $values = [];
        
        $allowedFields = ['title', 'date', 'month', 'location', 'description', 'category', 'image', 'status'];
        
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
        
        $sql = "UPDATE activities SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($values);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'Activity not found'], 404);
        }
        
        jsonResponse(['message' => 'Activity updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function deleteActivity($id) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'Activity ID is required'], 400);
    }
    
    try {
        $stmt = $pdo->prepare("UPDATE activities SET status = 'deleted', updated_at = NOW() WHERE id = ?");
        $stmt->execute([$id]);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'Activity not found'], 404);
        }
        
        jsonResponse(['message' => 'Activity deleted successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}
