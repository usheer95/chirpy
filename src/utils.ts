
export function removeProfane(body: string) : string
{
    let profane = ["kerfuffle", "sharbert", "fornax"];
    
    let bodyArr = body.split(' ');

    for (let i = 0; i < bodyArr.length; i++) {
        if (profane.includes(bodyArr[i].toLowerCase())) {
            bodyArr[i] = "****";
        }  
    }

    return bodyArr.join(' ');
}


