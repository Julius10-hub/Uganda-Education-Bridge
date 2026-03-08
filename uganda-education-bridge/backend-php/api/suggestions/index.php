<?php
/**
 * Suggestions API for Uganda Education Bridge
 * Handles CRUD operations for user suggestions/feedback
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
        getSuggestions($db, $id);
        break;
    case 'POST':
        createSuggestion($db);
        break;
    case 'PUT':
        updateSuggestion($db, $id);
        break;
    case 'DELETE':
        deleteSuggestion($db, $id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

/**
 * Get suggestions from database
 */
function getSuggestions($db, $id = null) {
    try {
        if ($id) {
            $stmt = $db->prepare("SELECT * FROM suggestions WHERE id = ?");
            $stmt->execute([$id]);
            $suggestion = $stmt->fetch();
            
            if ($suggestion) {
                jsonResponse($suggestion);
            } else {
                jsonResponse(['error' => 'Suggestion not found'], 404);
            }
        } else {
            $stmt = $db->query("SELECT * FROM suggestions ORDER BY created_at DESC");
            $suggestions = $stmt->fetchAll();
            jsonResponse($suggestions);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to fetch suggestions: ' . $e->getMessage()], 500);
    }
}

/**
 * Create new suggestion
 */
function createSuggestion($db) {
    $data = getJsonInput();
    
    // Validate required fields
    $required = ['name', 'email', 'message'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }
    
    // Validate email format
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        jsonResponse(['error' => 'Invalid email format'], 400);
    }
    
    try {
        $stmt = $db->prepare("
            INSERT INTO suggestions (name, email, message, status)
            VALUES (?, ?, ?, ?)
        ");
        
        $stmt->execute([
            sanitize($data['name']),
            sanitize($data['email']),
            sanitize($data['message']),
            'new' // Default status
        ]);
        
        $suggestionId = $db->lastInsertId();
        
        jsonResponse([
            'message' => 'Suggestion submitted successfully',
            'id' => $suggestionId
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to create suggestion: ' . $e->getMessage()], 500);
    }
}

/**
 * Update suggestion (e.g., add reply, change status)
 */
function updateSuggestion($db, $id = null) {
    if (!$id) {
        jsonResponse(['error' => 'Suggestion ID is required'], 400);
    }
    
    $data = getJsonInput();
    
    try {
        // Check if suggestion exists
        $stmt = $db->prepare("SELECT * FROM suggestions WHERE id = ?");
        $stmt->execute([$id]);
        
        if (!$stmt->fetch()) {
            jsonResponse(['error' => 'Suggestion not found'], 404);
        }
        
        // Build update query
        $fields = [];
        $values = [];
        
        $allowedFields = ['name', 'email', 'message', 'status', 'reply'];
        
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
        
        $sql = "UPDATE suggestions SET " . implode(', ', $fields) . " WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute($values);
        
        jsonResponse(['message' => 'Suggestion updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to update suggestion: ' . $e->getMessage()], 500);
    }
}

/**
 * Delete suggestion
 */
function deleteSuggestion($db, $id = null) {
    if (!$id) {
        jsonResponse(['error' => 'Suggestion ID is required'], 400);
    }
    
    try {
        $stmt = $db->prepare("DELETE FROM suggestions WHERE id = ?");
        $deleted = $stmt->execute([$id]);
        
        if ($deleted && $stmt->rowCount() > 0) {
            jsonResponse(['message' => 'Suggestion deleted successfully']);
        } else {
            jsonResponse(['error' => 'Suggestion not found'], 404);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to delete suggestion: ' . $e->getMessage()], 500);
    }
}

