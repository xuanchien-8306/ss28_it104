type Callback = (value: number) => void;
const arr: number[] =[1,2,3,4,5];
const processArray = (array: number[], callback: Callback):void => {
    array.forEach((element, index) => {
        setTimeout(() => {
            callback(element);
        }, (index+1)*1000);
    })
}   

const prinIndex = (value: number):void =>{
    console.log("Phần tử thứ: ",value);
}

processArray(arr, prinIndex);