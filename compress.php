<?php
foreach(array_merge(['tooth.png','studio.jpg','logo.jpg','0.jpg'],glob('s?.jpg'),glob('case*.jpg')) as $f){
 $im=imagecreatefromstring(file_get_contents($f));imagealphablending($im,false);imagesavealpha($im,true);
 $base=pathinfo($f,PATHINFO_FILENAME);
 imagewebp($im,"$base.webp",90);
 if($base==='studio')imageavif($im,"$base.avif",65,7);
 if(str_starts_with($base,'case'))imagewebp(imagescale($im,180),"$base-thumb.webp",80);
}
