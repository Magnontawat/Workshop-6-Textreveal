const contents = document.querySelectorAll('.content');

document.addEventListener('scroll',showText);


function showText(){
    
    contents.forEach((item)=>{
        const imgEL = item.querySelector('img');
        const textEL = item.querySelector('.text');

        const scrollPosvalue = window.pageYOffset;
        console.log(scrollPosvalue);
        //500 + (100 / 50) 
        //502 => แสดงข้อความ

        const textPos = imgEL.offsetTop + imgEL.offsetHeight / 50 ;

        if(scrollPosvalue > textPos){ 
            //แสดงเนื้อหาออกมา
            textEL.classList.add('show-reveal');
        }else{
            //ปิดการแสดงเนื้อหา
            textEL.classList.remove('show-reveal');
        }
    });
}