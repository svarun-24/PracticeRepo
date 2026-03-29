var SumOfArray = /** @class */ (function () {
    function SumOfArray() {
    }
    SumOfArray.prototype.sumOfArray = function (num) {
        var sum = 0;
        for (var _i = 0, num_1 = num; _i < num_1.length; _i++) {
            var arr = num_1[_i];
            sum += arr;
        }
        return sum;
    };
    return SumOfArray;
}());
var sum = new SumOfArray();
console.log(sum.sumOfArray([1, 2, 3, 4, 5, 6, 7, 8]));
