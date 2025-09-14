type Callback = (value: boolean) => void;
const checkCondition = (condition: boolean, callback: Callback) => {
    setTimeout(() => {
        callback(condition);
    }, 1000)
}

const printCondition = (value: boolean) => {
    console.log("Điều kiện trả về: ",value);
}

checkCondition(false, printCondition);