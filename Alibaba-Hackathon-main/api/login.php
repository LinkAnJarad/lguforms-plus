<?php
/**
 * User Login API
 * Handles user authentication
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

include_once 'config/database.php';

// Get database connection
$database = new Database();
$db = $database->getConnection();

// Check if database connection is successful
if ($db === null) {
    http_response_code(503);
    echo json_encode(array(
        "success" => false,
        "message" => "Unable to connect to database. Please check your database configuration."
    ));
    exit();
}

// Get posted data
$json = file_get_contents("php://input");
$data = json_decode($json);

// Response array
$response = array();

// Debug: Log the raw input
error_log("Login raw input: " . $json);
error_log("Login parsed data: " . print_r($data, true));

// Check if email and password are set
if (!empty($data) && !empty($data->email) && !empty($data->password)) {
    
    try {
        // Query to check user credentials
        $query = "SELECT user_id, first_name, middle_name, last_name, email, phone, password_hash, status 
                  FROM users 
                  WHERE email = :email 
                  LIMIT 1";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(":email", $data->email);
        $stmt->execute();
        
        $num = $stmt->rowCount();
        
        if ($num > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            
            // Verify password
            if (password_verify($data->password, $row['password_hash'])) {
                
                // Check if user is suspended
                if ($row['status'] === 'suspended') {
                    http_response_code(403);
                    $response["success"] = false;
                    $response["message"] = "Account has been suspended.";
                    echo json_encode($response);
                    exit();
                }
                
                // Generate session token
                $sessionToken = bin2hex(random_bytes(32));
                
                // Create session record
                $sessionQuery = "INSERT INTO user_sessions 
                                (user_id, session_token, ip_address, user_agent, expires_at) 
                                VALUES 
                                (:userId, :sessionToken, :ipAddress, :userAgent, DATE_ADD(NOW(), INTERVAL 24 HOUR))";
                
                $sessionStmt = $db->prepare($sessionQuery);
                $sessionStmt->bindParam(":userId", $row['user_id']);
                $sessionStmt->bindParam(":sessionToken", $sessionToken);
                $ipAddress = $_SERVER['REMOTE_ADDR'];
                $sessionStmt->bindParam(":ipAddress", $ipAddress);
                $userAgent = $_SERVER['HTTP_USER_AGENT'];
                $sessionStmt->bindParam(":userAgent", $userAgent);
                $sessionStmt->execute();
                
                // Create audit log
                $auditQuery = "INSERT INTO audit_logs 
                              (user_id, action, ip_address) 
                              VALUES 
                              (:userId, 'USER_LOGIN', :ipAddress)";
                
                $auditStmt = $db->prepare($auditQuery);
                $auditStmt->bindParam(":userId", $row['user_id']);
                $auditStmt->bindParam(":ipAddress", $ipAddress);
                $auditStmt->execute();
                
                // Set response code
                http_response_code(200);
                
                // Prepare response
                $response["success"] = true;
                $response["message"] = "Login successful.";
                $response["sessionToken"] = $sessionToken;
                $response["user"] = array(
                    "userId" => $row['user_id'],
                    "firstName" => $row['first_name'],
                    "middleName" => $row['middle_name'],
                    "lastName" => $row['last_name'],
                    "email" => $row['email'],
                    "phone" => $row['phone'],
                    "status" => $row['status']
                );
                
                echo json_encode($response);
                
            } else {
                // Password incorrect
                http_response_code(401);
                $response["success"] = false;
                $response["message"] = "Invalid email or password.";
                echo json_encode($response);
            }
            
        } else {
            // User not found
            http_response_code(401);
            $response["success"] = false;
            $response["message"] = "Invalid email or password.";
            echo json_encode($response);
        }
        
    } catch (Exception $e) {
        error_log("Login error: " . $e->getMessage());
        http_response_code(503);
        $response["success"] = false;
        $response["message"] = "Unable to login. " . $e->getMessage();
        echo json_encode($response);
    }
    
} else {
    // Set response code - 400 bad request
    http_response_code(400);
    $response["success"] = false;
    $response["message"] = "Email and password are required. Received: " . $json;
    echo json_encode($response);
}
?>