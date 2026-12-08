<?php
// BigRock (Apache + PHP) enquiry handler. Spam protection is the honeypot field.

header('Content-Type: application/json');
header('Cache-Control: no-store');

function reply($body, $status = 200) {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function field($name) {
    $value = isset($_POST[$name]) ? $_POST[$name] : '';
    return is_string($value) ? trim(str_replace("\r\n", "\n", $value)) : '';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(['ok' => false], 405);
}

// Honeypot first: bots get a success response and nothing else happens.
if (!empty($_POST['company_website'])) {
    reply(['ok' => true]);
}

$name = field('name');
$phone = field('phone');
$email = field('email');
$service = field('service');
$message = field('message');

// Keep in step with SERVICE_OPTIONS and PHONE_PATTERN in src/content/site.ts.
$services = ['Flight Booking', 'Investments', 'Insurance', 'Employee Benefit Valuation',
    'Social Media Management', 'Graphic Designing', 'Market Research', 'Other'];

$errors = [];
if (!preg_match('/^[^\r\n]{2,80}$/u', $name)) $errors['name'] = ['Enter your name'];
if (!preg_match('/^(\+91[\s\-]?|0)?[6-9]\d{4}[\s\-]?\d{5}$/D', $phone)) $errors['phone'] = ['Enter a valid Indian mobile number'];
if ($email !== '' && (strlen($email) > 120 || !filter_var($email, FILTER_VALIDATE_EMAIL))) $errors['email'] = ['Enter a valid email'];
if (!in_array($service, $services, true)) $errors['service'] = ['Choose a service'];
if (!preg_match('/^.{0,2000}$/us', $message)) $errors['message'] = ['Message is too long'];
if (field('consent') !== 'on') $errors['consent'] = ['Consent is required'];
if ($errors) {
    reply(['ok' => false, 'errors' => $errors], 400);
}

$to = 'contact@hashels.com';
$from = 'no-reply@hashels.com';
$subject = '=?UTF-8?B?' . base64_encode("New enquiry: $service from $name") . '?=';
$body = "Name: $name\nPhone: $phone\nEmail: " . ($email ?: '-') . "\nService: $service\nMessage: " . ($message ?: '-');
$headers = [
    "From: Hashels Website <$from>",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
];
// $email passed FILTER_VALIDATE_EMAIL, so it cannot inject extra headers.
if ($email !== '') $headers[] = "Reply-To: $email";

if (!mail($to, $subject, chunk_split(base64_encode($body)), implode("\r\n", $headers), "-f$from")) {
    error_log('Enquiry: mail() failed');
    reply(['ok' => false], 502);
}

reply(['ok' => true]);
