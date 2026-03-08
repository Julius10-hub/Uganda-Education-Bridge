<?php
/**
 * Market API for Uganda Education Bridge
 * Handles CRUD operations for market items (education products/services)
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
        getMarketItems($db, $id);
        break;
    case 'POST':
        createMarketItem($db);
        break;
    case 'PUT':
        updateMarketItem($db, $id);
        break;
    case 'DELETE':
        deleteMarketItem($db, $id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

/**
 * Get market items from database
 */
function getMarketItems($db, $id = null) {
    try {
        if ($id) {
            $stmt = $db->prepare("SELECT * FROM market_items WHERE id = ?");
            $stmt->execute([$id]);
            $item = $stmt->fetch();
            
            if ($item) {
                jsonResponse($item);
            } else {
                jsonResponse(['error' => 'Item not found'], 404);
            }
        } else {
            // Check for filter parameters
            $category = isset($_GET['category']) ? $_GET['category'] : null;
            $location = isset($_GET['location']) ? $_GET['location'] : null;
            
            $sql = "SELECT * FROM market_items WHERE status = 'active'";
            $params = [];
            
            if ($category) {
                $sql .= " AND category = ?";
                $params[] = $category;
            }
            if ($location) {
                $sql .= " AND location LIKE ?";
                $params[] = "%$location%";
            }
            
            $sql .= " ORDER BY created_at DESC";
            
            $stmt = $db->prepare($sql);
            $stmt->execute($params);
            $items = $stmt->fetchAll();
            jsonResponse($items);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to fetch items: ' . $e->getMessage()], 500);
    }
}

/**
 * Create new market item
 */
function createMarketItem($db) {
    $data = getJsonInput();
    
    // Validate required fields
    $required = ['title', 'category', 'price', 'location'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }
    
    try {
        $stmt = $db->prepare("
            INSERT INTO market_items (title, category, price, seller_name, seller_contact, location, description, image, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            sanitize($data['title']),
            sanitize($data['category']),
            sanitize($data['price']),
            sanitize($data['seller_name'] ?? ''),
            sanitize($data['seller_contact'] ?? ''),
            sanitize($data['location']),
            sanitize($data['description'] ?? ''),
            sanitize($data['image'] ?? ''),
            sanitize($data['status'] ?? 'active')
        ]);
        
        $itemId = $db->lastInsertId();
        
        jsonResponse([
            'message' => 'Item created successfully',
            'id' => $itemId
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to create item: ' . $e->getMessage()], 500);
    }
}

/**
 * Update existing market item
 */
function updateMarketItem($db, $id = null) {
    if (!$id) {
        jsonResponse(['error' => 'Item ID is required'], 400);
    }
    
    $data = getJsonInput();
    
    try {
        // Check if item exists
        $stmt = $db->prepare("SELECT * FROM market_items WHERE id = ?");
        $stmt->execute([$id]);
        
        if (!$stmt->fetch()) {
            jsonResponse(['error' => 'Item not found'], 404);
        }
        
        // Build update query
        $fields = [];
        $values = [];
        
        $allowedFields = ['title', 'category', 'price', 'seller_name', 'seller_contact', 'location', 'description', 'image', 'status'];
        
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
        
        $sql = "UPDATE market_items SET " . implode(', ', $fields) . " WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute($values);
        
        jsonResponse(['message' => 'Item updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to update item: ' . $e->getMessage()], 500);
    }
}

/**
 * Delete market item
 */
function deleteMarketItem($db, $id = null) {
    if (!$id) {
        jsonResponse(['error' => 'Item ID is required'], 400);
    }
    
    try {
        $stmt = $db->prepare("DELETE FROM market_items WHERE id = ?");
        $deleted = $stmt->execute([$id]);
        
        if ($deleted && $stmt->rowCount() > 0) {
            jsonResponse(['message' => 'Item deleted successfully']);
        } else {
            jsonResponse(['error' => 'Item not found'], 404);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to delete item: ' . $e->getMessage()], 500);
    }
}

