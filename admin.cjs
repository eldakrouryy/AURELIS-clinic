const key=require('crypto').randomBytes(12).toString('base64url')
console.log('http://127.0.0.1:5181/  Login code:',key)
const php=process.env.PHP_BIN||(require('fs').existsSync('C:/xampp/php/php.exe')?'C:/xampp/php/php.exe':'php')
require('child_process').spawn(php,['-S','127.0.0.1:5181','-t','admin'],{stdio:'inherit',env:{...process.env,AURELIS_KEY:key}})
