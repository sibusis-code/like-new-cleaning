<?php
/**
 * LikeNew Cleaning Services - Contact Form Handler
 *
 * Validates and sanitizes the contact form submission, then emails the
 * enquiry to the business inbox. Responds with JSON for AJAX requests
 * (used by assets/js/contact.js) and falls back to a redirect for
 * non-JS form submissions.
 */

// ----------------------------------------------------------------------
// Configuration
// ----------------------------------------------------------------------
$recipientEmail = 'likenewcleaningsa@gmail.com';
$siteName       = 'LikeNew Cleaning Services';
$redirectPage   = '../contact.html';

// ----------------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------------
function isAjaxRequest()
{
    return isset($_SERVER['HTTP_X_REQUESTED_WITH'])
        && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
}

function respond($success, $message, $redirectPage)
{
    if (isAjaxRequest()) {
        header('Content-Type: application/json');
        echo json_encode(['success' => $success, 'message' => $message]);
        exit;
    }

    $status = $success ? 'success' : 'error';
    header('Location: ' . $redirectPage . '?status=' . $status);
    exit;
}

function cleanInput($value)
{
    $value = trim($value);
    $value = stripslashes($value);
    // Remove characters that could be used for header injection
    $value = str_replace(["\r", "\n", "%0a", "%0d"], '', $value);
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

// ----------------------------------------------------------------------
// Method check
// ----------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request method.', $redirectPage);
}

// ----------------------------------------------------------------------
// Spam protection - honeypot field
// ----------------------------------------------------------------------
if (!empty($_POST['website'])) {
    // Bots fill hidden fields - silently pretend success
    respond(true, 'Thank you! Your message has been sent. We will get back to you shortly.', $redirectPage);
}

// ----------------------------------------------------------------------
// Collect & sanitize input
// ----------------------------------------------------------------------
$name    = isset($_POST['name']) ? cleanInput($_POST['name']) : '';
$phone   = isset($_POST['phone']) ? cleanInput($_POST['phone']) : '';
$email   = isset($_POST['email']) ? trim($_POST['email']) : '';
$service = isset($_POST['service']) ? cleanInput($_POST['service']) : '';
$message = isset($_POST['message']) ? cleanInput($_POST['message']) : '';

// ----------------------------------------------------------------------
// Validation
// ----------------------------------------------------------------------
$errors = [];

if ($name === '' || strlen($name) > 100) {
    $errors[] = 'Please enter a valid name.';
}

if ($phone === '' || !preg_match('/^[0-9+\-\s()]{6,20}$/', $phone)) {
    $errors[] = 'Please enter a valid phone number.';
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
} else {
    $email = filter_var($email, FILTER_SANITIZE_EMAIL);
}

if ($service === '' || strlen($service) > 100) {
    $errors[] = 'Please select a service.';
}

if ($message === '' || strlen($message) > 2000) {
    $errors[] = 'Please enter a message (up to 2000 characters).';
}

if (!empty($errors)) {
    respond(false, implode(' ', $errors), $redirectPage);
}

// ----------------------------------------------------------------------
// Build & send email
// ----------------------------------------------------------------------
$subject = 'New Quote Request - ' . $siteName;

$body  = "You have received a new enquiry from the website contact form:\n\n";
$body .= "Name: {$name}\n";
$body .= "Phone: {$phone}\n";
$body .= "Email: {$email}\n";
$body .= "Service Required: {$service}\n";
$body .= "Message:\n{$message}\n\n";
$body .= "---\n";
$body .= "Submitted: " . date('Y-m-d H:i:s') . "\n";
$body .= "IP Address: " . cleanInput($_SERVER['REMOTE_ADDR'] ?? 'unknown') . "\n";

$headers   = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'From: ' . $siteName . ' <noreply@' . preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'likenewcleaning.co.za') . '>';
$headers[] = 'Reply-To: ' . $email;

$mailSent = @mail($recipientEmail, $subject, $body, implode("\r\n", $headers));

if ($mailSent) {
    respond(true, 'Thank you! Your message has been sent. We will get back to you shortly.', $redirectPage);
} else {
    respond(false, 'Sorry, your message could not be sent right now. Please contact us directly via WhatsApp or phone.', $redirectPage);
}
