<?php
session_start();
include 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email    = trim($_POST['email']);
    $password = $_POST['password'];

    $stmt = $conn->prepare("SELECT id, password FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows === 1) {
        $stmt->bind_result($user_id, $hashed_password);
        $stmt->fetch();

        if (password_verify($password, $hashed_password)) {
            $_SESSION['user_id'] = $user_id;
            $_SESSION['email'] = $email;

            echo "<script>alert('Đăng nhập thành công!'); window.location.href='index.html';</script>";
        } else {
            echo "<script>alert('❌ Sai mật khẩu.'); window.history.back();</script>";
        }
    } else {
        echo "<script>alert('❌ Tài khoản không tồn tại.'); window.history.back();</script>";
    }

    $stmt->close();
}
?>
