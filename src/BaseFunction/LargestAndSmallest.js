var LargeSmall = /** @class */ (function () {
    function LargeSmall() {
    }
    LargeSmall.prototype.LargestSmallest = function (num) {
        var largest = num[0];
        var smallest = num[0];
        for (var i = 1; i < num.length; i++) {
            if (num[i] > largest) {
                largest = num[i];
            }
            if (num[i] < smallest) {
                smallest = num[i];
            }
        }
        console.log("Largest Element: " + largest);
        console.log("Smallest Element: " + smallest);
    };
    return LargeSmall;
}());
var LargSmall = new LargeSmall();
LargSmall.LargestSmallest([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
