<?php
/**
 * Agents API for Uganda Education Bridge
 * Handles CRUD operations for education agents
 */

require_once __DIR__ . '/../../config.php';

header('Content-Type: application/json');

// Enable CORS for frontend
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Get database connection
$db = getDB();

if (!$db) {
    jsonResponse(['error' => 'Database connection failed'], 500);
}

$method = $_SERVER['REQUEST_METHOD'];

// Get ID from query string
$id = isset($_GET['id']) ? intval($_GET['id']) : null;

switch ($method) {
    case 'GET':
        getAgents($db, $id);
        break;
    case 'POST':
        createAgent($db);
        break;
    case 'PUT':
        updateAgent($db, $id);
        break;
    case 'DELETE':
        deleteAgent($db, $id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

/**
 * Get agents from database
 */
function getAgents($db, $id = null) {
    try {
        if ($id) {
            $stmt = $db->prepare("SELECT * FROM agents WHERE id = ?");
            $stmt->execute([$id]);
            $agent = $stmt->fetch();
            
            if ($agent) {
                jsonResponse($agent);
            } else {
                jsonResponse(['error' => 'Agent not found'], 404);
            }
        } else {
            $stmt = $db->query("SELECT * FROM agents ORDER BY created_at DESC");
            $agents = $stmt->fetchAll();
            jsonResponse($agents);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to fetch agents: ' . $e->getMessage()], 500);
    }
}

/**
 * Create new agent
 */
function createAgent($db) {
    $data = getJsonInput();
    
    // Validate required fields
    $required = ['name', 'location', 'email', 'phone'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }
    
    try {
        $stmt = $db->prepare("
            INSERT INTO agents (name, company, location, email, phone, services, description, photo, status, verified)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            sanitize($data['name']),
            sanitize($data['company'] ?? ''),
            sanitize($data['location']),
            sanitize($data['email']),
            sanitize($data['phone']),
            sanitize($data['services'] ?? ''),
            sanitize($data['description'] ?? ''),
            sanitize($data['photo'] ?? ''),
            sanitize($data['status'] ?? 'pending'),
            isset($data['verified']) ? (bool)$data['verified'] : false
        ]);
        
        $agentId = $db->lastInsertId();
        
        jsonResponse([
            'message' => 'Agent created successfully',
            'id' => $agentId
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to create agent: ' . $e->getMessage()], 500);
    }
}

/**
 * Update existing agent
 */
function updateAgent($db, $id = null) {
    if (!$id) {
        jsonResponse(['error' => 'Agent ID is required'], 400);
    }
    
    $data = getJsonInput();
    
    try {
        // Check if agent exists
        $stmt = $db->prepare("SELECT * FROM agents WHERE id = ?");
        $stmt->execute([$id]);
        
        if (!$stmt->fetch()) {
            jsonResponse(['error' => 'Agent not found'], 404);
        }
        
        // Build update query
        $fields = [];
        $values = [];
        
        $allowedFields = ['name', 'company', 'location', 'email', 'phone', 'services', 'description', 'photo', 'status', 'verified'];
        
        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $fields[] = "$field = ?";
                $values[] = ($field === 'verified') ? (bool)$data[$field] : sanitize($data[$field]);
            }
        }
        
        if (empty($fields)) {
            jsonResponse(['error' => 'No fields to update'], 400);
        }
        
        $values[] = $id;
        
        $sql = "UPDATE agents SET " . implode(', ', $fields) . " WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute($values);
        
        jsonResponse(['message' => 'Agent updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to update agent: ' . $e->getMessage()], 500);
    }
}

/**
 * Delete agent
 */
function deleteAgent($db, $id = null) {
    if (!$id) {
        jsonResponse(['error' => 'Agent ID is required'], 400);
    }
    
    try {
        $stmt = $db->prepare("DELETE FROM agents WHERE id = ?");
        $deleted = $stmt->execute([$id]);
        
        if ($deleted && $stmt->rowCount() > 0) {
            jsonResponse(['message' => 'Agent deleted successfully']);
        } else {
            jsonResponse(['error' => 'Agent not found'], 404);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to delete agent: ' . $e->getMessage()], 500);
    }
}

