<?php
/**
 * Agrodakk website contact form handler (for cPanel / PHP hosting).
 * The contact page posts JSON here; this sends it to the inbox below.
 *
 * TIP: for best deliverability, create a mailbox like no-reply@yourdomain.com
 * in cPanel > Email Accounts. Messages are sent "from" that address and
 * "Reply-To" the visitor, so you can just hit Reply.
 */

$TO_EMAIL = 'agrodakk@gmail.com';   // where enquiries are delivered
$SITE_NAME = 'Agrodakk Website';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($code, $payload) {
    http_response_code($code);
    echo json_encode($payload);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Only accept posts from this site
$host = strtolower(preg_replace('/[^a-z0-9.\-:]/i', '', $_SERVER['HTTP_HOST'] ?? ''));
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($origin && $host && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $host)) {
    respond(403, ['ok' => false, 'error' => 'Invalid request origin.']);
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot: real people never fill this hidden field
if (!empty($data['website'])) {
    respond(200, ['ok' => true]);
}

function clean_line($value, $max) {
    $value = trim(strip_tags((string) $value));
    $value = preg_replace('/[\r\n\t]+/', ' ', $value);       // no header injection
    $value = preg_replace('/[<>"]/', '', $value);
    return mb_substr($value, 0, $max);
}

$name    = clean_line($data['name'] ?? '', 100);
$email   = filter_var(trim((string) ($data['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$phone   = clean_line($data['phone'] ?? '', 40);
$company = clean_line($data['company'] ?? '', 120);
$topic   = clean_line($data['topic'] ?? 'General inquiry', 60);
$message = trim(strip_tags((string) ($data['message'] ?? '')));
$message = mb_substr($message, 0, 5000);

$allowedTopics = ['Bulk order', 'Partnership', 'Farmer registration', 'General inquiry', 'Newsletter signup'];
if (!in_array($topic, $allowedTopics, true)) {
    $topic = 'General inquiry';
}

if ($name === '' || !$email || mb_strlen($message) < 10) {
    respond(422, ['ok' => false, 'error' => 'Please add your name, a valid email and a short message.']);
}

// Basic rate limit: one message per 30 seconds per visitor session
session_start();
if (isset($_SESSION['agrodakk_last_send']) && (time() - $_SESSION['agrodakk_last_send']) < 30) {
    respond(429, ['ok' => false, 'error' => 'Please wait a moment before sending another message.']);
}

$domain = preg_replace('/^www\./', '', preg_replace('/:\d+$/', '', $host ?: 'agrodakk.com'));
$from   = 'no-reply@' . $domain;

$subject = "Website enquiry: {$topic} from {$name}";
$body  = "New enquiry from the Agrodakk website\n";
$body .= str_repeat('-', 44) . "\n\n";
$body .= "Topic:    {$topic}\n";
$body .= "Name:     {$name}\n";
$body .= "Email:    {$email}\n";
$body .= "Phone:    " . ($phone ?: '-') . "\n";
$body .= "Company:  " . ($company ?: '-') . "\n\n";
$body .= "Message:\n{$message}\n\n";
$body .= str_repeat('-', 44) . "\n";
$body .= "Sent " . date('D, j M Y H:i') . " from " . ($_SERVER['REMOTE_ADDR'] ?? 'unknown IP') . "\n";

$headers  = "From: {$SITE_NAME} <{$from}>\r\n";
$headers .= "Reply-To: {$name} <{$email}>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = @mail($TO_EMAIL, $encodedSubject, $body, $headers, '-f' . $from);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => "We couldn't send your message right now."]);
}

$_SESSION['agrodakk_last_send'] = time();
respond(200, ['ok' => true]);
