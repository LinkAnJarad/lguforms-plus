<?php
// Check if a user exists in the database
include_once 'config/database.php';

$email = isset($_GET['email']) ? $_GET['email'] : 'trial@gmail.com';

echo "Checking for user with email: $email\n";

try {
    $database = new Database();
    $db = $database->getConnection();
    
    if ($db) {
        echo "✅ Successfully connected to database!\n";
        
        // Check if user exists
        $stmt = $db->prepare("SELECT user_id, first_name, last_name, email, password_hash FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($user) {
            echo "✅ User found:\n";
            echo "  ID: " . $user['user_id'] . "\n";
            echo "  Name: " . $user['first_name'] . " " . $user['last_name'] . "\n";
            echo "  Email: " . $user['email'] . "\n";
            echo "  Password hash: " . $user['password_hash'] . "\n";
        } else {
            echo "❌ User not found.\n";
            
            // List all users
            echo "\nAll users in database:\n";
            $stmt = $db->query("SELECT user_id, first_name, last_name, email FROM users");
            $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
            foreach ($users as $user) {
                echo "  - " . $user['first_name'] . " " . $user['last_name'] . " (" . $user['email'] . ")\n";
            }
        }
    } else {
        echo "❌ Failed to connect to database.\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>