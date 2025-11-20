<?php
// Simple database connection test
include_once 'config/database.php';

echo "Testing database connection...\n";

try {
    $database = new Database();
    $db = $database->getConnection();
    
    if ($db) {
        echo "✅ Successfully connected to database!\n";
        
        // Test a simple query
        $stmt = $db->query("SELECT COUNT(*) as count FROM users");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "Found " . $result['count'] . " users in the database.\n";
    } else {
        echo "❌ Failed to connect to database.\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>