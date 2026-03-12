function submitName()
{
    let inputFieldN = document.querySelector("#inputName");
    let inputName = inputFieldN.value;
    let wantedName = document.querySelector("#outputName");
    wantedName.innerHTML = inputName
    console.log(inputName);
}

function submitCrimes()
{
    let inputFieldC = document.querySelector("#inputCrimes");
    let inputCrimes = inputFieldC.value;
    let wantedCrimes = document.querySelector("#outputCrimes");
    wantedCrimes.innerHTML = inputCrimes
    console.log(inputCrimes);
}

function submitBounty()
{
    let inputFieldB = document.querySelector("#inputBounty");
    let inputBounty = inputFieldB.value;
    let bounty = document.querySelector("#outputBounty");
    if (inputBounty <= 0)
    {
        console.log("Invalid Bounty")
    }
    else
    {
        bounty.innerHTML = ("$"+inputBounty)
    }

    console.log(inputBounty);
}

function submitImage()
{
    let inputFieldI = document.querySelector("#inputImage");
    let inputImage = inputFieldI.files[0];
    let villainPic = URL.createObjectURL(inputImage);
    let image = document.querySelector("img");
    image.src = villainPic;
}