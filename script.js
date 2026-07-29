const canvas = document.getElementById("flower");
const ctx = canvas.getContext("2d");


fetch("assets/sunflowers.json")
.then(response => response.json())
.then(regions => {

    drawFlower(regions);

});


function drawFlower(regions){

    let all = [];

    regions.forEach(r=>{
        r.contour.forEach(p=>{
            all.push(p);
        });
    });


    let minX = Math.min(...all.map(p=>p[0]));
    let maxX = Math.max(...all.map(p=>p[0]));

    let minY = Math.min(...all.map(p=>p[1]));
    let maxY = Math.max(...all.map(p=>p[1]));


    let scale = Math.min(
        600/(maxX-minX),
        600/(maxY-minY)
    );


    let centerX = (minX+maxX)/2;
    let centerY = (minY+maxY)/2;


    let i = 0;


    function animate(){

        if(i >= regions.length)
            return;


        let r = regions[i];


        ctx.fillStyle =
        `rgb(${r.color[0]},
             ${r.color[1]},
             ${r.color[2]})`;


        ctx.beginPath();


        r.contour.forEach((p,index)=>{

            let x =
            (p[0]-centerX)*scale+400;

            let y =
            (centerY-p[1])*scale+400;


            if(index===0)
                ctx.moveTo(x,y);
            else
                ctx.lineTo(x,y);

        });


        ctx.closePath();
        ctx.fill();


        i++;

        requestAnimationFrame(animate);

    }


    animate();

}