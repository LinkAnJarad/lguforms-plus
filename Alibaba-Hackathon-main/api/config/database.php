<?php
/**
 * Database Configuration
 * Configure your database connection here
 */

class Database {
    // Database credentials
    private $host = "localhost";
    private $db_name = "barangay_ekyc";
    private $username = "root";  // Default XAMPP MySQL username
    private $password = "";      // Default XAMPP MySQL password (empty)
    private $charset = "utf8mb4";
    public $conn;

    /**
     * Get database connection
     * @return PDO|null
     */
    public function getConnection() {
        $this->conn = null;

        try {
            $dsn = "mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=" . $this->charset;
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ];
            
            $this->conn = new PDO($dsn, $this->username, $this->password, $options);
        } catch(PDOException $exception) {
            echo "Connection error: " . $exception->getMessage();
        }

        return $this->conn;
    }
}
?>
