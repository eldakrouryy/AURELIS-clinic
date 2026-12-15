<?php
declare(strict_types=1);
if (!in_array($_SERVER['REMOTE_ADDR'],['127.0.0.1','::1'],true) || $_SERVER['HTTP_HOST']!=='127.0.0.1:5181') {http_response_code(403);exit;}
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
header('Cache-Control: no-store');
if(!is_dir(__DIR__.'/../sessions'))mkdir(__DIR__.'/../sessions',0700); session_save_path(__DIR__.'/../sessions'); session_name('AurelisAdmin');
session_start(['cookie_httponly'=>true,'cookie_samesite'=>'Strict','use_strict_mode'=>true]);
$secret=getenv('AURELIS_KEY');
if(!$secret){http_response_code(503);exit('Start with npm run admin');}
$_SESSION['token']??=bin2hex(random_bytes(32));
$fields=['address'=>'العنوان','hours'=>'ساعات العمل','team'=>'نبذة الفريق','technology'=>'الأجهزة المتاحة','doctor0'=>'طبيب الزراعة','doctor1'=>'طبيب التقويم','doctor2'=>'طبيب الحشو','doctor3'=>'طبيب علاج الألم','doctor4'=>'طبيب التجميل'];
$links=['map'=>'رابط موقع المركز','reviews'=>'رابط مراجعات جوجل','tour'=>'رابط الجولة المصورة'];
$path=__DIR__.'/../dist/clinic.json';
$values=json_decode(file_get_contents($path),true,512,JSON_THROW_ON_ERROR);
function esc($s){return htmlspecialchars($s,ENT_QUOTES,'UTF-8');}
$notice='';
if($_SERVER['REQUEST_METHOD']==='POST'){
 if(!hash_equals($_SESSION['token'],$_POST['token']??'')){http_response_code(403);exit;}
 if(isset($_POST['out'])){session_destroy();header('Location: /');exit;}
 if(isset($_POST['key'])){
 if(hash_equals($secret,$_POST['key'])){session_regenerate_id(true);$_SESSION['auth']=hash('sha256',$secret);$_SESSION['token']=bin2hex(random_bytes(32));}else{$notice='رمز غير صحيح';}
 }elseif(($_SESSION['auth']??'')===hash('sha256',$secret)){
 $next=[];
 foreach($fields as $id=>$title)foreach(['Ar','En'] as $lang){$k=$id.$lang;$next[$k]=trim($_POST[$k]??'');}
 foreach($links as $k=>$title){$v=trim($_POST[$k]??'');if($v!==''&&(!filter_var($v,FILTER_VALIDATE_URL)||!str_starts_with($v,'https://'))){$notice='راجع روابط HTTPS';break;}$next[$k]=$v;}
 if(!$notice){
 $json=json_encode($next,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
 if(file_put_contents($path,$json,LOCK_EX)!==false){$values=$next;$notice='تم الحفظ. حدّث صفحة الموقع لرؤية التعديل.';}else{$notice='تعذّر حفظ الملف';}
 }
 }
}
?><!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>أوريليس | إدارة المحتوى</title>
<style>body{max-width:900px;margin:auto;padding:5%;background:#f8f7f1;color:#153e36;font:18px/1.6 Dubai,Arial}fieldset{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;border:1px solid #b3c2b3;margin:20px 0}textarea,input{display:block;width:100%;box-sizing:border-box;padding:12px;font:inherit;border:1px solid #acb8ae}button{padding:12px 24px;font:inherit;background:#153e36;color:white;border:0;margin:15px 0;cursor:pointer}</style>
<h1>أوريليس · إدارة المحتوى</h1><strong><?=esc($notice)?></strong><form method="post"><input type="hidden" name="token" value="<?=esc($_SESSION['token'])?>">
<?php if(($_SESSION['auth']??'')!==hash('sha256',$secret)):?>
<label>رمز التشغيل الظاهر في نافذة الطرفية<input type="password" name="key" required></label><button>دخول</button>
<?php else:?>
<p>هذه البيانات تظهر للزوار. أدخل معلومات معتمدة فقط ولا تضف أي بيانات مرضى. اترك الحقول غير المتوفرة فارغة.</p>
<?php foreach($fields as $id=>$title):?><fieldset><legend><?=esc($title)?></legend>
<?php foreach(['Ar','En'] as $lang):$k=$id.$lang;?><label><?=$lang?><textarea name="<?=$k?>" rows="3" dir="auto" maxlength="1000"><?=esc($values[$k]??'')?></textarea></label><?php endforeach;?></fieldset><?php endforeach;?>
<?php foreach($links as $k=>$title):?><label><?=esc($title)?><input type="url" dir="ltr" name="<?=$k?>" value="<?=esc($values[$k]??'')?>"></label><?php endforeach;?>
<button>حفظ البيانات</button> <button name="out" formnovalidate>تسجيل الخروج</button><?php endif;?></form></html>

