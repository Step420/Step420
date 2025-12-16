<?php
// backend/api/admissions.php - Appointments/Admissions management

// CORS Headers
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../db.php';

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Fetch all admissions/appointments
        $sql = "SELECT * FROM (
            SELECT id, patient_name, admission_date, status, department, doctor_assigned, bed_number,
                   TO_CHAR(admission_date, 'YYYY-MM-DD HH24:MI') as formatted_date
            FROM admissions 
            ORDER BY admission_date DESC
        )";
        
        $stmt = executeQuery($sql);
        
        $admissions = [];
        while ($row = oci_fetch_array($stmt, OCI_ASSOC)) {
            $admissions[] = array_change_key_case($row, CASE_LOWER);
        }
        
        echo json_encode($admissions);
    }
    elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Add new admission/appointment
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->patient_name) || !isset($data->department)) {
            throw new Exception("Missing required fields");
        }
        
        $status = $data->status ?? 'Scheduled';
        $doctor = $data->doctor_assigned ?? 'TBD';
        $bed = $data->bed_number ?? null;
        $admissionDate = $data->admission_date ?? date('Y-m-d H:i:s');
        
        $sql = "INSERT INTO admissions (patient_name, admission_date, status, department, doctor_assigned, bed_number) 
                VALUES (:patient_name, TO_DATE(:admission_date, 'YYYY-MM-DD HH24:MI:SS'), :status, :department, :doctor, :bed)";
        
        executeQuery($sql, [
            ':patient_name' => $data->patient_name,
            ':admission_date' => $admissionDate,
            ':status' => $status,
            ':department' => $data->department,
            ':doctor' => $doctor,
            ':bed' => $bed
        ]);
        
        echo json_encode(["success" => true, "message" => "Admission created successfully"]);
    }
    elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        // Update admission status
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->id)) {
            throw new Exception("Admission ID required");
        }
        
        $sql = "UPDATE admissions SET ";
        $params = [':id' => $data->id];
        $updates = [];
        
        if (isset($data->status)) {
            $updates[] = "status = :status";
            $params[':status'] = $data->status;
        }
        if (isset($data->doctor_assigned)) {
            $updates[] = "doctor_assigned = :doctor";
            $params[':doctor'] = $data->doctor_assigned;
        }
        if (isset($data->bed_number)) {
            $updates[] = "bed_number = :bed";
            $params[':bed'] = $data->bed_number;
        }
        
        if (empty($updates)) {
            throw new Exception("No fields to update");
        }
        
        $sql .= implode(", ", $updates) . " WHERE id = :id";
        executeQuery($sql, $params);
        
        echo json_encode(["success" => true, "message" => "Admission updated successfully"]);
    }
    elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
        // Delete admission
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->id)) {
            throw new Exception("Admission ID required");
        }
        
        $sql = "DELETE FROM admissions WHERE id = :id";
        executeQuery($sql, [':id' => $data->id]);
        
        echo json_encode(["success" => true, "message" => "Admission deleted successfully"]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}
?>
