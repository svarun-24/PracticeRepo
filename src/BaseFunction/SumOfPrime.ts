function isPrime(num: number):  boolean
{
    if(num<=1)
        {
            return false;
        }

    for(let i=2;i<=Math.sqrt(num);i++)
    {
        if(num%i === 0)
        {
            return false;
        }
    }
    return true;
}

function SumOfPrime(num: number[]): number
{
    let sum=0;
    for(let i=0;i<=num.length-1;i++)
    {
        if(isPrime(num[i]))
        {
            sum+=num[i];
        }
    }
    return sum;
}

console.log(SumOfPrime([1,2,3,4,5,6,7,8,9,10,13]));