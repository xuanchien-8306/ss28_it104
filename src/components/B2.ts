//B1: định nghĩa kiểu dữ liệu của CallBack
type Callback = () => void
//B2: tạo hàm delaydCallback(callback, delayTime)
const delayCallback = (callback: Callback, delay: number) => {
    //B3: sử dụng setTimeOut để gọi callback sau delayTime
    setTimeout(() => {
        callback()
    }, delay)
}

//B4: viết hàm prinFunction() => in ra khi hàm callback được gọi
const printFunction = ():void =>{
    console.log("Kết quả delay");
}

delayCallback(printFunction, 2000);
    
