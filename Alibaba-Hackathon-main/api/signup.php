<?php
/**
 * User Signup API
 * Handles user registration and KYC data submission
 */

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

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

include_once 'config/database.php';

// Get database connection
$database = new Database();
$db = $database->getConnection();

// Check database connection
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
error_log("Signup raw input: " . $json);
error_log("Signup parsed data: " . print_r($data, true));

// Check if required fields are set
if (
    !empty($data->firstName) &&
    !empty($data->lastName) &&
    !empty($data->email) &&
    !empty($data->phone) &&
    !empty($data->password) &&
    isset($data->verificationType)
) {
    
    try {
        // Start transaction
        $db->beginTransaction();
        
        // 1. Check if email already exists
        $checkQuery = "SELECT user_id FROM users WHERE email = :email LIMIT 1";
        $checkStmt = $db->prepare($checkQuery);
        $checkStmt->bindParam(":email", $data->email);
        $checkStmt->execute();
        
        if ($checkStmt->rowCount() > 0) {
            http_response_code(400);
            echo json_encode(array("success" => false, "message" => "Email already exists."));
            exit();
        }
        
        // 2. Insert user data
        $query = "INSERT INTO users 
                  (first_name, middle_name, last_name, email, phone, password_hash, has_middle_name, status) 
                  VALUES 
                  (:firstName, :middleName, :lastName, :email, :phone, :passwordHash, :hasMiddleName, 'pending')";
        
        $stmt = $db->prepare($query);
        
        // Hash password
        $passwordHash = password_hash($data->password, PASSWORD_BCRYPT);
        
        // Bind values
        $stmt->bindParam(":firstName", $data->firstName);
        $stmt->bindParam(":middleName", $data->middleName);
        $stmt->bindParam(":lastName", $data->lastName);
        $stmt->bindParam(":email", $data->email);
        $stmt->bindParam(":phone", $data->phone);
        $stmt->bindParam(":passwordHash", $passwordHash);
        $hasMiddleName = !empty($data->middleName) ? 1 : 0;
        $stmt->bindParam(":hasMiddleName", $hasMiddleName);
        
        // Execute query
        if ($stmt->execute()) {
            $userId = $db->lastInsertId();
            
            // 3. Create KYC verification record
            $kycQuery = "INSERT INTO kyc_verification 
                        (user_id, verification_method, verification_status) 
                        VALUES 
                        (:userId, :verificationMethod, 'pending')";
            
            $kycStmt = $db->prepare($kycQuery);
            $kycStmt->bindParam(":userId", $userId);
            $kycStmt->bindParam(":verificationMethod", $data->verificationType);
            $kycStmt->execute();
            
            $kycId = $db->lastInsertId();
            
            // 4. Handle ID scan data if provided
            if ($data->verificationType === 'id-scan' && !empty($data->idData) && is_object($data->idData)) {
                // Only insert if we have at least id_type
                if (!empty($data->idData->idType)) {
                    $idQuery = "INSERT INTO id_documents 
                               (kyc_id, user_id, id_type, id_number, issue_date, expiry_date, front_image_path, back_image_path) 
                               VALUES 
                               (:kycId, :userId, :idType, :idNumber, :issueDate, :expiryDate, :frontImage, :backImage)";
                    
                    $idStmt = $db->prepare($idQuery);
                    $idStmt->bindParam(":kycId", $kycId);
                    $idStmt->bindParam(":userId", $userId);
                    $idStmt->bindParam(":idType", $data->idData->idType);
                    
                    $idNumber = $data->idData->idNumber ?? '';
                    $issueDate = $data->idData->issueDate ?? null;
                    $expiryDate = $data->idData->expiryDate ?? null;
                    $frontImage = $data->idData->frontImage ?? null;
                    $backImage = $data->idData->backImage ?? null;
                    
                    $idStmt->bindParam(":idNumber", $idNumber);
                    $idStmt->bindParam(":issueDate", $issueDate);
                    $idStmt->bindParam(":expiryDate", $expiryDate);
                    $idStmt->bindParam(":frontImage", $frontImage);
                    $idStmt->bindParam(":backImage", $backImage);
                    $idStmt->execute();
                }
            }
            
            // 5. Handle bill scan data if provided
            if ($data->verificationType === 'bill-scan' && !empty($data->billData) && is_object($data->billData)) {
                // Only insert if we have at least document_type
                if (!empty($data->billData->documentType)) {
                    $billQuery = "INSERT INTO residency_documents 
                                 (kyc_id, user_id, document_type, provider_issuer, billing_period, account_number_last4, document_path, additional_document_path) 
                                 VALUES 
                                 (:kycId, :userId, :docType, :provider, :billingPeriod, :accountLast4, :docPath, :additionalDocPath)";
                    
                    $billStmt = $db->prepare($billQuery);
                    $billStmt->bindParam(":kycId", $kycId);
                    $billStmt->bindParam(":userId", $userId);
                    $billStmt->bindParam(":docType", $data->billData->documentType);
                    
                    $provider = $data->billData->providerIssuer ?? null;
                    $billingPeriod = $data->billData->billingPeriod ?? null;
                    $accountLast4 = $data->billData->accountNumberLast4 ?? null;
                    $docPath = $data->billData->documentPath ?? null;
                    $additionalDocPath = $data->billData->additionalDocumentPath ?? null;
                    
                    $billStmt->bindParam(":provider", $provider);
                    $billStmt->bindParam(":billingPeriod", $billingPeriod);
                    $billStmt->bindParam(":accountLast4", $accountLast4);
                    $billStmt->bindParam(":docPath", $docPath);
                    $billStmt->bindParam(":additionalDocPath", $additionalDocPath);
                    $billStmt->execute();
                }
            }
            
            // 6. Handle face verification data if provided
            if (!empty($data->faceData) && is_object($data->faceData)) {
                $faceQuery = "INSERT INTO face_verification 
                             (kyc_id, user_id, face_image_path, is_verified) 
                             VALUES 
                             (:kycId, :userId, :faceImage, :isVerified)";
                
                $faceStmt = $db->prepare($faceQuery);
                $faceStmt->bindParam(":kycId", $kycId);
                $faceStmt->bindParam(":userId", $userId);
                
                $faceImage = $data->faceData->faceImagePath ?? null;
                $isVerified = isset($data->faceData->isVerified) ? ($data->faceData->isVerified ? 1 : 0) : 0;
                
                $faceStmt->bindParam(":faceImage", $faceImage);
                $faceStmt->bindParam(":isVerified", $isVerified);
                $faceStmt->execute();
            }
            
            // 7. Create audit log
            $auditQuery = "INSERT INTO audit_logs 
                          (user_id, action, table_name, record_id, new_values, ip_address) 
                          VALUES 
                          (:userId, 'USER_SIGNUP', 'users', :recordId, :newValues, :ipAddress)";
            
            $auditStmt = $db->prepare($auditQuery);
            $auditStmt->bindParam(":userId", $userId);
            $auditStmt->bindParam(":recordId", $userId);
            $newValues = json_encode(array(
                "email" => $data->email,
                "verification_type" => $data->verificationType
            ));
            $auditStmt->bindParam(":newValues", $newValues);
            $ipAddress = $_SERVER['REMOTE_ADDR'];
            $auditStmt->bindParam(":ipAddress", $ipAddress);
            $auditStmt->execute();
            
            // Commit transaction
            $db->commit();
            
            // Set response code - 201 created
            http_response_code(201);
            
            // Tell the user
            $response["success"] = true;
            $response["message"] = "User was created successfully.";
            $response["userId"] = $userId;
            $response["kycId"] = $kycId;
            
            echo json_encode($response);
        } else {
            throw new Exception("Unable to create user.");
        }
        
    } catch (Exception $e) {
        // Rollback transaction on error
        $db->rollBack();
        
        // Set response code - 503 service unavailable
        http_response_code(503);
        
        $response["success"] = false;
        $response["message"] = "Unable to create user. " . $e->getMessage();
        
        echo json_encode($response);
    }
    
} else {
    // Set response code - 400 bad request
    http_response_code(400);
    
    $response["success"] = false;
    $response["message"] = "Unable to create user. Data is incomplete. Received: " . $json;
    
    echo json_encode($response);
}
?>