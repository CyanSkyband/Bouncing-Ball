let x, y, d, r, g, b, xDir, yDir, speed;


function setup () {
createCanvas(windowWidth, windowHeight);

x = width/2;
y = height/2;
d = random(30,100);

xDir = random(-1,1);
yDir = random(-1,1);

speed = 3;

r = 31;
g = 167;
b = 116;


}


function draw() {
background (90,105,157,10);

r = random (10,225);
g = random (10,225);
b = random (10,225);

fill(r, g, b);
noStroke();
circle(x,y,d);


//
if ((x > width)||(x < 0))
{
  
  xDir = -xDir;

}  
if ((y > height)||(y < 0))
  
{

yDir = -yDir;
}


x += xDir*speed;
y += yDir*speed;

}
