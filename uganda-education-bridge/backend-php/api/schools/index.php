<?php
/**
 * Schools API - Uganda Education Bridge
 * PHP Backend
 * 
 * GET    /api/schools/index.php          - Get all schools
 * GET    /api/schools/index.php?id=1     - Get single school
 * POST   /api/schools/index.php          - Create school
 * PUT    /api/schools/index.php          - Update school
 * DELETE /api/schools/index.php?id=1     - Delete school
 */

require_once __DIR__ . '/../../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = getJsonInput();

// Handle query params
$id = $_GET['id'] ?? null;

// Route the request
switch ($method) {
    case 'GET':
        getSchools($id);
        break;
    case 'POST':
        if ($id) {
            updateSchool($id, $input);
        } else {
            createSchool($input);
        }
        break;
    case 'PUT':
        updateSchool($id, $input);
        break;
    case 'DELETE':
        deleteSchool($id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

/**
 * Get all schools or single school
 */
function getSchools($id = null) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    try {
        if ($id) {
            $stmt = $pdo->prepare("SELECT * FROM schools WHERE id = ?");
            $stmt->execute([$id]);
            $school = $stmt->fetch();
            
            if (!$school) {
                jsonResponse(['error' => 'School not found'], 404);
            }
            
            jsonResponse($school);
        } else {
            $stmt = $pdo->query("SELECT * FROM schools WHERE status = 'active' ORDER BY created_at DESC");
            $schools = $stmt->fetchAll();
            jsonResponse($schools);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

/**
 * Create new school
 */
function createSchool($data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    // Validate required fields
    $required = ['name', 'category', 'district'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO schools (name, category, district, rating, image, description, phone, email, address, founded, students, facilities, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())
        ");
        
        $stmt->execute([
            sanitize($data['name']),
            sanitize($data['category']),
            sanitize($data['district']),
            $data['rating'] ?? 0,
            $data['image'] ?? null,
            $data['description'] ?? null,
            $data['phone'] ?? null,
            $data['email'] ?? null,
            $data['address'] ?? null,
            $data['founded'] ?? null,
            $data['students'] ?? null,
            isset($data['facilities']) ? json_encode($data['facilities']) : null
        ]);
        
        $id = $pdo->lastInsertId();
        
        jsonResponse([
            'message' => 'School created successfully',
            'id' => $id
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

/**
 * Update school
 */
function updateSchool($id, $data) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'School ID is required'], 400);
    }
    
    try {
        // Build update query dynamically
        $fields = [];
        $values = [];
        
        $allowedFields = ['name', 'category', 'district', 'rating', 'image', 'description', 'phone', 'email', 'address', 'founded', 'students', 'facilities', 'status'];
        
        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $fields[] = "$field = ?";
                $values[] = $field === 'facilities' ? json_encode($data[$field]) : sanitize($data[$field]);
            }
        }
        
        if (empty($fields)) {
            jsonResponse(['error' => 'No fields to update'], 400);
        }
        
        $values[] = $id;
        
        $sql = "UPDATE schools SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($values);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'School not found'], 404);
        }
        
        jsonResponse(['message' => 'School updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}

/**
 * Delete school
 */
function deleteSchool($id) {
    $pdo = getDB();
    
    if (!$pdo) {
        jsonResponse(['error' => 'Database connection failed'], 500);
    }
    
    if (!$id) {
        jsonResponse(['error' => 'School ID is required'], 400);
    }
    
    try {
        // Soft delete - just update status
        $stmt = $pdo->prepare("UPDATE schools SET status = 'deleted', updated_at = NOW() WHERE id = ?");
        $stmt->execute([$id]);
        
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'School not found'], 404);
        }
        
        jsonResponse(['message' => 'School deleted successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
}
