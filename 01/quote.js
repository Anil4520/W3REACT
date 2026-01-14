const arr=[`Small steps today build big tomorrows`,
    `Progress matters more than perfection always`,
    `Dream big, start small, stay consistent` ,   
    `Your effort today shapes your future`,
    `Discipline now creates freedom later`,
   ` Believe in growth, not instant results`,
    `Every day is a fresh chance`,
   ` Hard work beats talent every time`,
    `Stay focused, stay patient, stay strong`,
   ` Action turns goals into reality`,
   ` Consistency creates confidence and success`,
   ` Learn, adapt, and keep moving forward`,
  `  Fear fades when action begins`,
   ` Success starts with showing up`,
    `One choice can change everything`,
    `Trust the process, keep going`,
   ` Growth happens outside your comfort zone`,
   ` Your mindset shapes your outcomes`,
   ` Keep pushing, you’re closer than you think`,
]
const button=document.querySelector("button");
const quote=document.querySelector("h1");
button.addEventListener('click',()=>{
    const index=Math.floor(Math.random()*19);
    quote.textContent=arr[index];
})