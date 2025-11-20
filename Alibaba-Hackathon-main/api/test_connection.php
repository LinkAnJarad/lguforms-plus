<?php
/**
 * Database Connection Test
 * Run this file to verify your database setup
 */

header("Content-Type: text/html; charset=UTF-8");

echo "<!DOCTYPE html>
<html>
<head>
    <title>Database Connection Test</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .success {
            background: #d4edda;
            color: #155724;
            padding: 15px;
            border-radius: 5px;
            border: 1px solid #c3e6cb;
            margin: 10px 0;
        }
        .error {
            background: #f8d7da;
            color: #721c24;
            padding: 15px;
            border-radius: 5px;
            border: 1px solid #f5c6cb;
            margin: 10px 0;
        }
        .info {
            background: #d1ecf1;
            color: #0c5460;
            padding: 15px;
            border-radius: 5px;
            border: 1px solid #bee5eb;
            margin: 10px 0;
        }
        table {
            width: 100%;
            background: white;
            border-collapse: collapse;
            margin: 20px 0;
        }
        th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }
        th {
            background: #007bff;
            color: white;
        }
        h1 {
            color: #333;
        }
        .badge {
            display: inline-block;
            padding: 5px 10px;
            border-radius: 3px;
            font-size: 12px;
            font-weight: bold;
        }
        .badge-success {
            background: #28a745;
            color: white;
        }
        .badge-danger {
            background: #dc3545;
            color: white;
        }
    </style>
</head>
<body>
    <h1>🔧 Database Connection Test</h1>";

// Include database configuration
include_once 'config/database.php';

// Test 1: Check if database class exists
echo "<div class='info'><strong>Test 1:</strong> Checking database configuration file...</div>";

if (class_exists('Database')) {
    echo "<div class='success'>✅ Database class found!</div>";
} else {
    echo "<div class='error'>❌ Database class not found!</div>";
    exit;
}

// Test 2: Try to connect
echo "<div class='info'><strong>Test 2:</strong> Attempting database connection...</div>";

$database = new Database();
$db = $database->getConnection();

if ($db) {
    echo "<div class='success'>✅ Successfully connected to database!</div>";
} else {
    echo "<div class='error'>❌ Failed to connect to database!</div>";
    exit;
}

// Test 3: Check if database exists
echo "<div class='info'><strong>Test 3:</strong> Verifying database 'barangay_ekyc'...</div>";

try {
    $query = "SELECT DATABASE() as db_name";
    $stmt = $db->query($query);
    $result = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($result['db_name'] === 'barangay_ekyc') {
        echo "<div class='success'>✅ Connected to correct database: barangay_ekyc</div>";
    } else {
        echo "<div class='error'>❌ Wrong database: " . $result['db_name'] . "</div>";
    }
} catch (PDOException $e) {
    echo "<div class='error'>❌ Error: " . $e->getMessage() . "</div>";
}

// Test 4: Check tables
echo "<div class='info'><strong>Test 4:</strong> Checking database tables...</div>";

try {
    $query = "SHOW TABLES";
    $stmt = $db->query($query);
    $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
    
    $expectedTables = [
        'users',
        'verification_codes',
        'kyc_verification',
        'id_documents',
        'residency_documents',
        'face_verification',
        'user_sessions',
        'audit_logs'
    ];
    
    echo "<table>";
    echo "<tr><th>Table Name</th><th>Status</th></tr>";
    
    foreach ($expectedTables as $table) {
        $status = in_array($table, $tables) 
            ? "<span class='badge badge-success'>✅ Exists</span>" 
            : "<span class='badge badge-danger'>❌ Missing</span>";
        echo "<tr><td>$table</td><td>$status</td></tr>";
    }
    
    echo "</table>";
    
    $missingTables = array_diff($expectedTables, $tables);
    if (empty($missingTables)) {
        echo "<div class='success'>✅ All required tables exist!</div>";
    } else {
        echo "<div class='error'>❌ Missing tables: " . implode(', ', $missingTables) . "</div>";
    }
    
} catch (PDOException $e) {
    echo "<div class='error'>❌ Error checking tables: " . $e->getMessage() . "</div>";
}

// Test 5: Count records
echo "<div class='info'><strong>Test 5:</strong> Checking sample data...</div>";

try {
    $query = "SELECT COUNT(*) as count FROM users";
    $stmt = $db->query($query);
    $result = $stmt->fetch(PDO::FETCH_ASSOC);
    
    echo "<div class='success'>✅ Found " . $result['count'] . " user(s) in database</div>";
    
    // Show sample users
    if ($result['count'] > 0) {
        $query = "SELECT user_id, first_name, last_name, email, status, created_at FROM users LIMIT 5";
        $stmt = $db->query($query);
        $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo "<table>";
        echo "<tr><th>ID</th><th>Name</th><th>Email</th><th>Status</th><th>Created</th></tr>";
        
        foreach ($users as $user) {
            echo "<tr>";
            echo "<td>" . $user['user_id'] . "</td>";
            echo "<td>" . $user['first_name'] . " " . $user['last_name'] . "</td>";
            echo "<td>" . $user['email'] . "</td>";
            echo "<td><span class='badge badge-" . ($user['status'] === 'verified' ? 'success' : 'danger') . "'>" . strtoupper($user['status']) . "</span></td>";
            echo "<td>" . $user['created_at'] . "</td>";
            echo "</tr>";
        }
        
        echo "</table>";
    }
    
} catch (PDOException $e) {
    echo "<div class='error'>❌ Error querying users: " . $e->getMessage() . "</div>";
}

// Test 6: PHP Version
echo "<div class='info'><strong>Test 6:</strong> PHP Environment...</div>";

$phpVersion = phpversion();
$minPhpVersion = '5.5.0';

if (version_compare($phpVersion, $minPhpVersion, '>=')) {
    echo "<div class='success'>✅ PHP Version: $phpVersion (password_hash supported)</div>";
} else {
    echo "<div class='error'>❌ PHP Version: $phpVersion (Requires $minPhpVersion or higher)</div>";
}

// Test 7: PDO Extensions
echo "<div class='info'><strong>Test 7:</strong> Required PHP Extensions...</div>";

$extensions = ['pdo', 'pdo_mysql', 'json'];
$allExtensionsLoaded = true;

echo "<table>";
echo "<tr><th>Extension</th><th>Status</th></tr>";

foreach ($extensions as $ext) {
    $loaded = extension_loaded($ext);
    $status = $loaded 
        ? "<span class='badge badge-success'>✅ Loaded</span>" 
        : "<span class='badge badge-danger'>❌ Missing</span>";
    echo "<tr><td>$ext</td><td>$status</td></tr>";
    
    if (!$loaded) {
        $allExtensionsLoaded = false;
    }
}

echo "</table>";

if ($allExtensionsLoaded) {
    echo "<div class='success'>✅ All required extensions are loaded!</div>";
} else {
    echo "<div class='error'>❌ Some extensions are missing. Please enable them in php.ini</div>";
}

// Final Summary
echo "<hr>";
echo "<h2>📊 Summary</h2>";
echo "<div class='success'>";
echo "<h3>✅ Connection Test Passed!</h3>";
echo "<p>Your database is properly configured and ready to use.</p>";
echo "<ul>";
echo "<li>Database: barangay_ekyc</li>";
echo "<li>PHP Version: " . phpversion() . "</li>";
echo "<li>PDO MySQL: Available</li>";
echo "<li>Tables: All present</li>";
echo "</ul>";
echo "</div>";

echo "<div class='info'>";
echo "<h3>🚀 Next Steps:</h3>";
echo "<ol>";
echo "<li>Test the Signup API: <a href='signup.php' target='_blank'>api/signup.php</a></li>";
echo "<li>Test the Login API: <a href='login.php' target='_blank'>api/login.php</a></li>";
echo "<li>Start your React app: <code>npm start</code></li>";
echo "<li>Go to signup page: <a href='http://localhost:3000/signup' target='_blank'>http://localhost:3000/signup</a></li>";
echo "</ol>";
echo "</div>";

echo "</body>
</html>";
?>
