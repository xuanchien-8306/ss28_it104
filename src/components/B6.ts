type Callback = () => void;

const task1 = (callback: Callback):void => {
    setTimeout(() => {
        console.log("Task 1 được chạy");
        callback();
    }, 1000);
}

const task2 = (callback: Callback):void => {
    setTimeout(() => {
        console.log("Task 2 được chạy");
        callback();
    }, 1500);
}

const task3 = (callback: Callback):void => {
    setTimeout(() => {
        console.log("Task 3 được chạy");
        callback();
    }, 2000);
}

task1(() => {
    task2(() => {
        task3(() => {
            console.log("Hoàn thành");
        })
    })
})