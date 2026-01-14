const form=document.querySelector("form");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const income=document.querySelector("#income");
    const amount=parseInt(income.value);

    const result=doc.querySelector("h2");
    const totalTax=0;
    if(amount<=500000)
    totalTax=amount*0.01;

    else if(amount<=700000){
        totalTax=(amount-500000)*0.1+5000
    }
    else if(amount<=1000000){
        totalTax=(amount-700000)*0.2+5000+20000
    }
    else if(amount<=2000000){
        totalTax=(amount-1000000)*0.3+500+20000+60000
    }
    else if(amount<=5000000){
        totalTax=(amount-2000000)*0.36+500+20000+60000+300000
    }
    else{
       totalTax=(amount-3000000)*0.39+500+20000+60000+300000+1080000
    }
    result.textContent=`Total Tax:${totalTax}`;
    e.reset();
})