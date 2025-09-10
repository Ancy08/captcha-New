const captchatext = generateCaptcha(6)
document.getElementById("captcha").textContent = captchatext
// selecting button
document.getElementById("button").addEventListener("click",function(){
    const userInput = document.getElementById("input").value
    if(userInput===captchatext)
    {
        alert("Captcha Verified")
    }
    else{
        alert("Wrong Captcha, please try again")
    }
})
// generating random captcha
function generateCaptcha(length = 6){
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789"
    let captcha = ""
    for (i=0;i<length;i++){
        captcha +=chars.charAt(Math.floor(Math.random()*chars.length))
    }
    return captcha

}