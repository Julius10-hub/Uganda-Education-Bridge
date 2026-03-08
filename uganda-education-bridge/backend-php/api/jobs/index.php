<?php
/**
 * Jobs API - Uganda Education Bridge
 * PHP Backend
 * 
 * GET    /api/jobs/index.php          - Get all jobs
 * GET    /api/jobs/index.php?id=1     - Get single job
 * POST   /api/jobs/index.php          - Create job
 * PUT    /api/jobs/index.php          - Update job
 * DELETE /api/jobs/index.php?id=1     - Delete job
 */

require_once __DIR__ . '/../../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = getJsonInput();

$id = $_GET['id'] ?? null;

switch ($method) {
    case 'GET':
        getJobs($id);
        break;
    case 'POST':
        if ($id) {
            updateJob($id, $input);
        } else {
            createJob($input);
        }
        break;
    case 'PUT':
        updateJob($id, $input);
        break;
    case 'DELETE':
        deleteJob($id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

function getJobs($id = null) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    try {
        if ($id) {
            $stmt = $pdo->prepare("SELECT * FROM jobs WHERE id = ?");
            $stmt->execute([$id]);
            $job = $stmt->fetch();
            
            if (!$job) {
                jsonResponse(['error' => 'Job not found'], 404);
            }
            
            jsonResponse($job);
        } else {
            $stmt = $pdo->query("SELECT * FROM jobs WHERE status = 'active' ORDER BY created_at DESC");
            $jobs = $stmt->fetchAll();
            jsonResponse($jobs);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function createJob($data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    $required = ['title', 'organization', 'location', 'category', 'deadline'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO jobs (title, organization, location, category, deadline, description, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())
        ");
        
        $stmt->execute([
            sanitize($data['title']),
            sanitize($data['organization']),
            sanitize($data['location']),
            sanitize($data['category']),
            sanitize($data['deadline']),
            $data['description'] ?? null
        ]);
        
        $id = $pdo->lastInsertId();
        
        jsonResponse([
            'message' => 'Job created successfully',
            'id' => $id
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function updateJob($id, $data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'Job ID is required'], 400);
    }
    
    try {
        $fields = [];
        $values = [];
        
        $allowedFields = ['title', 'organization', 'location', 'category', 'deadline', 'description', 'status'];
        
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
        
        $sql = "UPDATE jobs SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($values);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'Job not found'], 404);
        }
        
        jsonResponse(['message' => 'Job updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

function deleteJob($id) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'Job ID is required'], 400);
    }
    
    try {
        $stmt = $pdo->prepare("UPDATE jobs SET status = 'deleted', updated_at = NOW() WHERE id = ?");
        $stmt->execute([$id]);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'Job not found'], 404);
        }
        
        jsonResponse(['message' => 'Job deleted successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}
