class SumOfArray
{
    sumOfArray(num: number[]): number
    {
        let sum=0;
        for(let arr of num)
        {
            sum+=arr;
        }
        return sum;
    }
}

let sum=new SumOfArray();
console.log(sum.sumOfArray([1,2,3,4,5,6,7,8]));