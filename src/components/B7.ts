type Callback = ( index: number, element: number, arr: number[]) => void;

const array: number[] = [5,2,6,3,8]
const myForEach = (arr: number[], callback: Callback) => {
    for(let i = 0; i < arr.length; i++){
        callback( i, arr[i], arr);
    }
}

const printArr = ( index:number, element:number, arr:number[]):void => {
    console.log(`Vị trí: ${index}   |   Phần tử: ${element}   |   Mảng: [${arr}]`);
}

myForEach(array, printArr);