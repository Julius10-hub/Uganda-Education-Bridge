<?php
/**
 * Papers API for Uganda Education Bridge
 * Handles CRUD operations for past papers (E-Library)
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
        getPapers($db, $id);
        break;
    case 'POST':
        createPaper($db);
        break;
    case 'PUT':
        updatePaper($db, $id);
        break;
    case 'DELETE':
        deletePaper($db, $id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

/**
 * Get papers from database
 */
function getPapers($db, $id = null) {
    try {
        if ($id) {
            $stmt = $db->prepare("SELECT * FROM papers WHERE id = ?");
            $stmt->execute([$id]);
            $paper = $stmt->fetch();
            
            if ($paper) {
                jsonResponse($paper);
            } else {
                jsonResponse(['error' => 'Paper not found'], 404);
            }
        } else {
            // Check for filter parameters
            $level = isset($_GET['level']) ? $_GET['level'] : null;
            $subject = isset($_GET['subject']) ? $_GET['subject'] : null;
            $year = isset($_GET['year']) ? $_GET['year'] : null;
            
            $sql = "SELECT * FROM papers WHERE 1=1";
            $params = [];
            
            if ($level) {
                $sql .= " AND level = ?";
                $params[] = $level;
            }
            if ($subject) {
                $sql .= " AND subject LIKE ?";
                $params[] = "%$subject%";
            }
            if ($year) {
                $sql .= " AND year = ?";
                $params[] = $year;
            }
            
            $sql .= " ORDER BY year DESC, subject ASC";
            
            $stmt = $db->prepare($sql);
            $stmt->execute($params);
            $papers = $stmt->fetchAll();
            jsonResponse($papers);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to fetch papers: ' . $e->getMessage()], 500);
    }
}

/**
 * Create new paper
 */
function createPaper($db) {
    $data = getJsonInput();
    
    // Validate required fields
    $required = ['subject', 'level', 'year', 'file_url'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }
    
    try {
        $stmt = $db->prepare("
            INSERT INTO papers (subject, level, year, exam_body, term, file_url, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            sanitize($data['subject']),
            sanitize($data['level']),
            sanitize($data['year']),
            sanitize($data['exam_body'] ?? ''),
            sanitize($data['term'] ?? ''),
            sanitize($data['file_url']),
            sanitize($data['status'] ?? 'active')
        ]);
        
        $paperId = $db->lastInsertId();
        
        jsonResponse([
            'message' => 'Paper created successfully',
            'id' => $paperId
        ], 201);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to create paper: ' . $e->getMessage()], 500);
    }
}

/**
 * Update existing paper
 */
function updatePaper($db, $id = null) {
    if (!$id) {
        jsonResponse(['error' => 'Paper ID is required'], 400);
    }
    
    $data = getJsonInput();
    
    try {
        // Check if paper exists
        $stmt = $db->prepare("SELECT * FROM papers WHERE id = ?");
        $stmt->execute([$id]);
        
        if (!$stmt->fetch()) {
            jsonResponse(['error' => 'Paper not found'], 404);
        }
        
        // Build update query
        $fields = [];
        $values = [];
        
        $allowedFields = ['subject', 'level', 'year', 'exam_body', 'term', 'file_url', 'status'];
        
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
        
        $sql = "UPDATE papers SET " . implode(', ', $fields) . " WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute($values);
        
        jsonResponse(['message' => 'Paper updated successfully']);
        
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to update paper: ' . $e->getMessage()], 500);
    }
}

/**
 * Delete paper
 */
function deletePaper($db, $id = null) {
    if (!$id) {
        jsonResponse(['error' => 'Paper ID is required'], 400);
    }
    
    try {
        $stmt = $db->prepare("DELETE FROM papers WHERE id = ?");
        $deleted = $stmt->execute([$id]);
        
        if ($deleted && $stmt->rowCount() > 0) {
            jsonResponse(['message' => 'Paper deleted successfully']);
        } else {
            jsonResponse(['error' => 'Paper not found'], 404);
        }
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Failed to delete paper: ' . $e->getMessage()], 500);
    }
}

/**
 * Increment download count
 */
function incrementDownload($db, $id) {
    try {
        $stmt = $db->prepare("UPDATE papers SET download_count = download_count + 1 WHERE id = ?");
        $stmt->execute([$id]);
        
        return true;
    } catch (PDOException $e) {
        return false;
    }
}

