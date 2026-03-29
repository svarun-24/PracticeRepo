class LargeSmall
{
    LargestSmallest(num: number[])
    {
        let largest = num[0];
        let smallest = num[0];

        for(let i=1;i<num.length;i++)
        {
            if(num[i]> largest)
            {
                largest=num[i];
            }
            if(num[i]<smallest)
            {
                smallest=num[i];
            }
        }

        console.log("Largest Element: "+largest)
        console.log("Smallest Element: "+ smallest);
    }
}

let LargSmall=new LargeSmall();
LargSmall.LargestSmallest([0,1,2,3,4,5,6,7,8,9,10]);