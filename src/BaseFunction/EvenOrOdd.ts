class EvenOrOdd
{
    EvenOdd(num: number[])
    {
        let EvenArray: number[] = [];
        let OddArray: number[] = [];

        for(let i=0;i<num.length-1;i++)
        {
            if(num[i]%2 === 0)
            {
                EvenArray.push(num[i]);
            }
            else
            {
                OddArray.push(num[i]);
            }
        }
        console.log("Even Array: "+ EvenArray);
        console.log("Odd Array: "+ OddArray)
    }
}

let EveOdd=new EvenOrOdd();
EveOdd.EvenOdd([1,2,3,4,5,6,7,8,9,10]);