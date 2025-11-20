<?php
// Test login functionality
include_once 'config/database.php';

$email = 'trial@gmail.com';
$password = 'Passw0rd!';

echo "Testing login for user: $email\n";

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
            echo "✅ User found. Verifying password...\n";
            
            // Verify password
            if (password_verify($password, $user['password_hash'])) {
                echo "✅ Password verified successfully!\n";
                echo "Login would be successful for " . $user['first_name'] . " " . $user['last_name'] . "\n";
            } else {
                echo "❌ Password verification failed.\n";
                echo "Stored hash: " . $user['password_hash'] . "\n";
            }
        } else {
            echo "❌ User not found.\n";
        }
    } else {
        echo "❌ Failed to connect to database.\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>