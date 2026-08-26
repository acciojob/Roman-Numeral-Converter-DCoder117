function convertToRoman(num) {
  	const obj = {
      0:['M',1000], 
      1:['D', 500], 
      2:['C', 100], 
      3:['L', 50], 
      4:['X', 10], 
      5:['V', 5], 
      6:['I', 1]
    };
	const result = "";
  //your code here
	while(num >= 1000){
		num -= 1000;
		result += "M"
	}
	while(num>=500){
		result += "D";
		num -= 500;
	}
	while(num>=100){
		result += "C";
		num -= 100;
	}
	while(num>=50){
		result += "L";
		num -= 50;
	}
	while(num>=10){
		result += "X";
		num -= 10;
	}
	while(num>=5){
		result += "V";
		num -= 5;
	}
	while(num>=1){
		result += "I";
		num -= 1;
	}
	return result;
}
// You can test your code by running the above function and printing it to console by pressing the run button at the top. To run it with input 36, uncomment the following line

 console.log(convertToRoman(36));




// do not edit below this line
module.exports = convertToRoman
