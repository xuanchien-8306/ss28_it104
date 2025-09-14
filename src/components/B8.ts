type Callback = (value:number) => void;

const myFilter = (array: number[],search: number, callback: Callback): number[] => {
    const result: number[] = [];
    for (const i in array) {
        if (arr[i] === search){
            result.push(arr[i])
            callback(arr[i])
        } 
    }
    return result;  
}

const arr: number[] = [1,2,3,2,5] 
const printArray = (value: number):void =>{
    console.log(value);
}

const found = myFilter(arr, 2, printArray);
console.log(found); 

