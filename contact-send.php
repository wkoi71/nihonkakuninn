<?php
/* =========================================================================
   contact-send.php — お問い合わせフォームの送信先（NTT サーバー / PHP 8.3）

   contact.html の「この内容で送信する」から POST され、
   旧サイトの「その他お問合わせ」と同じアドレスへメールで届ける。
   応答は JSON: {"ok":true} / {"ok":false,"error":"..."}
   ========================================================================= */

ini_set('display_errors', '0');
date_default_timezone_set('Asia/Tokyo');
header('Content-Type: application/json; charset=UTF-8');

const MAIL_TO   = 'toiawase@jac.biz-web.jp';
const MAIL_FROM = 'toiawase@jac.biz-web.jp';
/* サイトは www あり・なしの両方で表示されるため、どちらからの送信も受け付ける */
const SITE_HOSTS = ['jac.biz-web.jp', 'www.jac.biz-web.jp'];
const TYPES     = ['採用について', 'その他'];

function respond(int $status, array $body): void {
  http_response_code($status);
  echo json_encode($body, JSON_UNESCAPED_UNICODE);
  exit;
}

function field(string $key, int $max): string {
  $v = isset($_POST[$key]) && is_string($_POST[$key]) ? trim($_POST[$key]) : '';
  return mb_substr($v, 0, $max, 'UTF-8');
}

/* メールヘッダーに入る値から改行を除き、ヘッダーインジェクションを防ぐ */
function oneLine(string $v): string {
  return str_replace(["\r", "\n"], ' ', $v);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  respond(405, ['ok' => false, 'error' => 'method']);
}

/* 他サイトのページからの送信は受け付けない */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array(parse_url($origin, PHP_URL_HOST), SITE_HOSTS, true)) {
  respond(403, ['ok' => false, 'error' => 'origin']);
}

/* 人には見えない入力欄（website）に値があればボット。成功を装って破棄する */
if (field('website', 200) !== '') {
  respond(200, ['ok' => true]);
}

$name    = oneLine(field('name', 100));
$email   = oneLine(field('email', 254));
$tel     = oneLine(field('tel', 30));
$type    = field('type', 20);
$message = field('message', 5000);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !in_array($type, TYPES, true)) {
  respond(400, ['ok' => false, 'error' => 'invalid']);
}

mb_language('Japanese');
mb_internal_encoding('UTF-8');

$subject = "【HPお問い合わせ】{$type}（{$name} 様）";
$body = implode("\n", [
  'ホームページのお問い合わせフォームから送信がありました。',
  '',
  "お名前　　　　　：{$name}",
  "メールアドレス　：{$email}",
  '電話番号　　　　：' . ($tel !== '' ? $tel : '（未入力）'),
  "お問い合わせ種類：{$type}",
  '',
  '― お問い合わせ内容 ―',
  $message !== '' ? $message : '（未入力）',
  '',
  '――――――――――――',
  '送信日時：' . date('Y-m-d H:i:s'),
  'このメールに返信すると、お問い合わせ者（' . $email . '）宛てになります。',
]);
$headers = implode("\r\n", [
  'From: ' . MAIL_FROM,
  'Reply-To: ' . $email,
]);

$sent = mb_send_mail(MAIL_TO, $subject, $body, $headers, '-f' . MAIL_FROM);
respond($sent ? 200 : 500, $sent ? ['ok' => true] : ['ok' => false, 'error' => 'send']);
