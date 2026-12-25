<?php
/**
 * Agrodakk website contact form handler (cPanel / PHP hosting).
 * The contact page posts JSON here; this emails it to the inbox below.
 *
 * Sending method:
 *   1. SMTP through the no-reply mailbox (reliable): used when the config file
 *      ../agrodakk-mail-config.php exists. That file lives in the cPanel HOME folder,
 *      one level ABOVE public_html, so the password is never public and never in Git.
 *   2. Otherwise PHP mail() as a fallback (some hosts block it).
 *
 * If sending fails, the reason is written to the server error log (never shown to visitors).
 */

$TO_EMAIL  = 'agrodakk@gmail.com';   // where enquiries are delivered
$SITE_NAME = 'Agrodakk Website';
$CONFIG    = dirname(__DIR__) . '/agrodakk-mail-config.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($code, $payload) {
    http_response_code($code);
    echo json_encode($payload);
    exit;
}

function log_failure($reason) {
    error_log('[agrodakk contact.php] ' . $reason);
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

$data = json_decode(file_get_contents('php://input'), true);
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
$message = mb_substr(trim(strip_tags((string) ($data['message'] ?? ''))), 0, 5000);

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

$domain  = preg_replace('/^www\./', '', preg_replace('/:\d+$/', '', $host ?: 'agrodakk.com'));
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
$body .= "Reply to this email to answer {$name} directly.\n";

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encodedName    = '=?UTF-8?B?' . base64_encode($name) . '?=';

/* ------------------------------------------------------------------ */
/* SMTP sending (no external libraries)                               */
/* ------------------------------------------------------------------ */
function smtp_send(array $cfg, $from, $fromName, $to, $replyTo, $replyName, $subject, $body, &$error) {
    $hostName = $cfg['host'] ?? 'localhost';
    $port     = (int) ($cfg['port'] ?? 465);
    $secure   = strtolower($cfg['secure'] ?? 'ssl');        // 'ssl' (465), 'tls' (587) or '' (none)
    $verify   = (bool) ($cfg['verify_tls'] ?? true);

    $ctx = stream_context_create(['ssl' => [
        'verify_peer'       => $verify,
        'verify_peer_name'  => $verify,
        'allow_self_signed' => !$verify,
        'SNI_enabled'       => true,
        'peer_name'         => $hostName,
    ]]);
    $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $hostName . ':' . $port;
    $fp = @stream_socket_client($remote, $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) {
        $error = "connect to {$remote} failed: {$errstr} ({$errno})";
        return false;
    }
    stream_set_timeout($fp, 20);

    $read = function () use ($fp) {
        $out = '';
        while (($line = fgets($fp, 1024)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;   // last line of a reply
        }
        return $out;
    };
    $step = function ($command, array $expect, $label) use ($fp, $read, &$error) {
        if ($command !== null) fwrite($fp, $command . "\r\n");
        $reply = $read();
        if (!in_array((int) substr($reply, 0, 3), $expect, true)) {
            $error = "{$label} rejected: " . trim($reply);
            return false;
        }
        return true;
    };

    $helo = preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
    $ok = $step(null, [220], 'greeting') && $step("EHLO {$helo}", [250], 'EHLO');

    if ($ok && $secure === 'tls') {
        $ok = $step('STARTTLS', [220], 'STARTTLS');
        if ($ok && !stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            $error = 'STARTTLS handshake failed';
            $ok = false;
        }
        $ok = $ok && $step("EHLO {$helo}", [250], 'EHLO after STARTTLS');
    }

    if ($ok && !empty($cfg['username'])) {
        $ok = $step('AUTH LOGIN', [334], 'AUTH')
           && $step(base64_encode($cfg['username']), [334], 'username')
           && $step(base64_encode($cfg['password'] ?? ''), [235], 'password (check the mailbox password)');
    }

    $ok = $ok && $step("MAIL FROM:<{$from}>", [250], 'MAIL FROM')
              && $step("RCPT TO:<{$to}>", [250, 251], 'RCPT TO')
              && $step('DATA', [354], 'DATA');

    if ($ok) {
        $headers  = 'Date: ' . date('r') . "\r\n";
        $headers .= "From: {$fromName} <{$from}>\r\n";
        $headers .= "To: <{$to}>\r\n";
        $headers .= "Reply-To: {$replyName} <{$replyTo}>\r\n";
        $headers .= "Subject: {$subject}\r\n";
        $headers .= 'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . substr(strrchr($from, '@'), 1) . ">\r\n";
        $headers .= "MIME-Version: 1.0\r\n";
        $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
        $headers .= "Content-Transfer-Encoding: 8bit\r\n";

        $text = preg_replace("/\r\n|\r|\n/", "\r\n", $body);
        $text = preg_replace('/^\./m', '..', $text);             // SMTP dot-stuffing
        fwrite($fp, $headers . "\r\n" . $text . "\r\n.\r\n");
        $ok = $step(null, [250], 'message body');
    }

    fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return $ok;
}

/* ------------------------------------------------------------------ */
/* Send                                                                */
/* ------------------------------------------------------------------ */
$sent  = false;
$error = '';

if (is_readable($CONFIG)) {
    $cfg  = include $CONFIG;
    $from = !empty($cfg['username']) ? $cfg['username'] : ('noreply@' . $domain);   // SMTP sender must match the login
    $sent = is_array($cfg) && smtp_send($cfg, $from, $SITE_NAME, $TO_EMAIL, $email, $encodedName, $encodedSubject, $body, $error);
    if (!$sent) log_failure('SMTP: ' . $error);
}

if (!$sent && function_exists('mail')) {
    $from     = 'noreply@' . $domain;
    $headers  = "From: {$SITE_NAME} <{$from}>\r\n";
    $headers .= "Reply-To: {$encodedName} <{$email}>\r\n";
    $headers .= "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";
    $sent = @mail($TO_EMAIL, $encodedSubject, $body, $headers, '-f' . $from)
         || @mail($TO_EMAIL, $encodedSubject, $body, $headers);   // some hosts reject the -f flag
    if (!$sent) log_failure('mail() failed' . (is_readable($CONFIG) ? ' (after SMTP failure)' : ' and no SMTP config found at ' . $CONFIG));
}

if (!$sent) {
    respond(500, ['ok' => false, 'error' => "We couldn't send your message right now."]);
}

$_SESSION['agrodakk_last_send'] = time();
respond(200, ['ok' => true]);
