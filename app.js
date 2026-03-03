const cl = console.log;

function hrCall() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let error = Math.random() >= 0.2 ? false : true;
            if (!error) {
                resolve("Candidate is shortlisted for 1st Round");
            } else {
                reject("Looking for a candidate");
            }
        }, 3000);
    });
}

function firstRound() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let error = Math.random() >= 0.2 ? false : true;
            if (!error) {
                resolve("Candidate is shortlisted for 2nd Round");
            } else {
                reject("Candidate is very poor in Basics");
            }
        }, 3000);
    });
}

function secondRound() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let error = Math.random() >= 0.2 ? false : true;
            if (!error) {
                resolve("Candidate is shortlisted for 3rd Round");
            } else {
                reject("Candidate is not able to write code");
            }
        }, 3000);
    });
}

function finalRound() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let error = Math.random() >= 0.2 ? false : true;
            if (!error) {
                resolve("The Candidate got selected");
            } else {
                reject("The candidate is not selected");
            }
        }, 3000);
    });
}

async function processInit() {
    try {
        let res1 = await hrCall();
        cl(res1);

        let res2 = await firstRound();
        cl(res2);

        let res3 = await secondRound();
        cl(res3);

        let res4 = await finalRound();
        cl(res4);

        Swal.fire({
            title: res4,
            icon: 'success',
            timer: 3000,
            showConfirmButton: false
        });

    } catch (err) {
        Swal.fire({
            title: err,
            icon: 'error',
            timer: 3000,
            showConfirmButton: false
        });
    }
}

processInit();