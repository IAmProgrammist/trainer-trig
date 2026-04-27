// Made for ungrateful piece of shit
// Fuck you
// By VladOS

// 12.03.2024

let playing = false;
let ansVal = 0;
const maxN = 4;
const answersAmount = 6;

let objs = [
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div")
];

objs[0].innerHTML = `
<math>
    <mrow>
        <mn>0</mn>
    </mrow>
</math>
`;
objs[0].val = 0;

objs[1].innerHTML = `
<math>
    <mrow>
        <mn>1</mn>
    </mrow>
</math>
`;
objs[1].val = 1;

objs[2].innerHTML = `
<math>
    <mrow>
        <mn>-</mn>
    </mrow>
</math>
`;
objs[2].val = NaN;

objs[3].innerHTML = `
<math>
    <mrow>
    <mfrac>
        <mi>1</mi>
        <mi>2</mi>
    </mfrac>
    </mrow>
</math>
`;
objs[3].val = 1 / 2;

objs[4].innerHTML = `
<math>
<mrow>
<mfrac>
    <msqrt>
        <mi>3</mi>
    </msqrt>
    <mi>2</mi>
</mfrac>
</mrow>
</math>
`;
objs[4].val = Math.sqrt(3) / 2;

objs[5].innerHTML = `
<math>
<mrow>
<mfrac>
    <msqrt>
        <mi>3</mi>
    </msqrt>
    <mi>3</mi>
</mfrac>
</mrow>
</math>
`;
objs[5].val = Math.sqrt(3) / 3;

objs[6].innerHTML = `
<math>
<mrow>
    <msqrt>
        <mi>3</mi>
    </msqrt>
</mrow>
</math>
`;
objs[6].val = Math.sqrt(3);

objs[7].innerHTML = `
<math>
<mrow>
<mfrac>
    <msqrt>
        <mi>2</mi>
    </msqrt>
    <mi>2</mi>
</mfrac>
</mrow>
</math>
`;
objs[7].val = Math.sqrt(2) / 2;

objs[8].innerHTML = `
<math>
    <mrow>
        <mn>-1</mn>
    </mrow>
</math>
`;
objs[8].val = -1;

objs[9].innerHTML = `
<math>
    <mrow>
    <mn>-</mn>
    <mfrac>
        <mi>1</mi>
        <mi>2</mi>
    </mfrac>
    </mrow>
</math>
`;
objs[9].val = -1 / 2;

objs[10].innerHTML = `
<math>
<mrow>
<mn>-</mn>
<mfrac>
    <msqrt>
        <mi>3</mi>
    </msqrt>
    <mi>2</mi>
</mfrac>
</mrow>
</math>
`;
objs[10].val = -Math.sqrt(3) / 2;

objs[11].innerHTML = `
<math>
<mrow>
<mn>-</mn>
<mfrac>
    <msqrt>
        <mi>3</mi>
    </msqrt>
    <mi>3</mi>
</mfrac>
</mrow>
</math>
`;
objs[11].val = -Math.sqrt(3) / 3;

objs[12].innerHTML = `
<math>
<mrow>
<mn>-</mn>
    <msqrt>
        <mi>3</mi>
    </msqrt>
</mrow>
</math>
`;
objs[12].val = -Math.sqrt(3);

objs[13].innerHTML = `
<math>
<mrow>
<mn>-</mn>
<mfrac>
    <msqrt>
        <mi>2</mi>
    </msqrt>
    <mi>2</mi>
</mfrac>
</mrow>
</math>
`;
objs[13].val = -Math.sqrt(2) / 2;

let anglesDeg = [0, 30, 45, 60];
let anglesRad = [0, Math.PI / 6, Math.PI / 4, Math.PI / 3];
let anglesRadOb = [{ a: 0, b: 1 }, { a: 1, b: 6 }, { a: 1, b: 4 }, { a: 1, b: 3 }];

function toRadians(angle) {
    return angle * (Math.PI / 180);
}

var gcd = function (a, b) {
    if (!b) {
        return a;
    }

    return gcd(b, a % b);
}

var gcm = function (a, b) {
    return (a * b) / gcd(a, b);
}

function addTwoFracs(frac1, frac2) {
    let gcmm = gcm(frac1.b, frac2.b);
    let res =  {
        a: (gcmm / frac1.b) * frac1.a + (gcmm / frac2.b) * frac2.a,
        b: gcmm
    };

    res.a /= gcd(res.a, res.b);
    res.b /= gcd(res.a, res.b);

    return res;
}

document.querySelector(".next").onclick = (ev) => {
    objs.forEach((el) => {
        el.classList.remove("answer-correct");
        el.classList.remove("answer-incorrect");
    })

    let task = "";
    let isDeg = true;
    let angle = 0;
    let radInd = 0;
    if (Math.random() < 0.5) {
        angle = anglesDeg[Math.floor(Math.random() * anglesDeg.length)];
    } else {
        isDeg = false;
        radInd = Math.floor(Math.random() * anglesRad.length);
        angle = anglesRad[radInd];
    }

    let n = Math.floor(Math.random() * maxN);
    angle += n * (isDeg ? 90 : Math.PI / 2);
    angle *= (Math.random() < 0.5 ? -1 : 1);

    let f = Math.random();
    if (f < 0.25) {
        ansVal = Math.cos(isDeg ? toRadians(angle) : angle);
        if (isDeg) {
            task = `cos(${angle < 0 ? '-' : ''}${Math.floor(Math.abs(angle)) + "<span>&#176;</span>"})`;
        } else {
            let fr = { a: n, b: 2 };
            let summ = addTwoFracs(anglesRadOb[radInd], fr);

            if (summ.a == 0) {
                task = `cos(0)`;
            } else if (summ.b == 1) {
                task = `cos(${angle < 0 ? '-' : ''}${Math.abs(summ.a)}&pi;)`
            } else {
                task = `
                <math>
                <mrow>
                    <mn>cos(${angle < 0 ? '-' : ''}</mn>
                    <mfrac>
                        <mi>${Math.abs(summ.a) == 1 ? "" : Math.abs(summ.a)}&pi;</mi>
                        <mi>${summ.b}</mi>
                    </mfrac>
                    <mn>)</mn>
                </mrow>
            </math>    
                `;
            }
        }
    } else if (f < 0.5) {
        ansVal = Math.sin(isDeg ? toRadians(angle) : angle);
        if (isDeg) {
            task = `sin(${angle < 0 ? '-' : ''}${Math.floor(Math.abs(angle)) + "<span>&#176;</span>"})`;
        } else {
            let fr = { a: n, b: 2 };
            let summ = addTwoFracs(anglesRadOb[radInd], fr);

            if (summ.a == 0) {
                task = `sin(0)`;
            } else if (summ.b == 1) {
                task = `sin(${angle < 0 ? '-' : ''}${Math.abs(summ.a)}&pi;)`
            } else {
                task = `
                <math>
                <mrow>
                    <mn>sin(${angle < 0 ? '-' : ''}</mn>
                    <mfrac>
                        <mi>${Math.abs(summ.a) == 1 ? "" : Math.abs(summ.a)}&pi;</mi>
                        <mi>${summ.b}</mi>
                    </mfrac>
                    <mn>)</mn>
                </mrow>
            </math>    
                `;
            }
        }
    } else if (f < 0.75) {
        ansVal = Math.tan(isDeg ? toRadians(angle) : angle);
        if (isDeg) {
            task = `tan(${angle < 0 ? '-' : ''}${Math.floor(Math.abs(angle)) + "<span>&#176;</span>"})`;
        } else {
            let fr = { a: n, b: 2 };
            let summ = addTwoFracs(anglesRadOb[radInd], fr);

            if (summ.a == 0) {
                task = `tan(0)`;
            } else if (summ.b == 1) {
                task = `tan(${angle < 0 ? '-' : ''}${Math.abs(summ.a)}&pi;)`
            } else {
                task = `
                <math>
                <mrow>
                    <mn>tan(${angle < 0 ? '-' : ''}</mn>
                    <mfrac>
                        <mi>${Math.abs(summ.a) == 1 ? "" : Math.abs(summ.a)}&pi;</mi>
                        <mi>${summ.b}</mi>
                    </mfrac>
                    <mn>)</mn>
                </mrow>
            </math>    
                `;
            }
        }
    } else {
        ansVal = 1 / Math.tan(isDeg ? toRadians(angle) : angle);
        if (isDeg) {
            task = `ctg(${angle < 0 ? '-' : ''}${Math.floor(Math.abs(angle)) + "<span>&#176;</span>"})`;
        } else {
            let fr = { a: n, b: 2 };
            let summ = addTwoFracs(anglesRadOb[radInd], fr);

            if (summ.a == 0) {
                task = `ctg(0)`;
            } else if (summ.b == 1) {
                task = `ctg(${angle < 0 ? '-' : ''}${Math.abs(summ.a)}&pi;)`
            } else {
                task = `
                <math>
                <mrow>
                    <mn>ctg(${angle < 0 ? '-' : ''}</mn>
                    <mfrac>
                        <mi>${Math.abs(summ.a) == 1 ? "" : Math.abs(summ.a)}&pi;</mi>
                        <mi>${summ.b}</mi>
                    </mfrac>
                    <mn>)</mn>
                </mrow>
            </math>    
                `;
            }
        }
    }

    document.querySelector(".task").innerHTML = task;

    let newObjs = [...objs];
    let find = newObjs.findIndex((el) => {
        return Math.abs(el.val - ansVal) < 0.00000001;
    });
    if (find == -1) {
        find = 2;
        ansVal = NaN;
    }

    let correctAnswer = newObjs[find];

    newObjs.splice(find, 1);
    newObjs = newObjs
        .map(value => ({ value, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ value }) => value);

    let answers = document.querySelector(".answers");
    answers.innerHTML = "";

    let randIndex = Math.floor(Math.random() * answersAmount);
    for (let i = 0; i < answersAmount; i++) {
        if (randIndex == i) {
            answers.appendChild(correctAnswer);
        } else {
            answers.appendChild(newObjs[i]);
        }
    }

    playing = true;
}

for (let obj of objs) {
    obj.onclick = (ev) => {
        if (!playing) {
            ev.preventDefault();
            return;
        }

        if (Math.abs(obj.val - ansVal) < 0.00000001 || Number.isNaN(obj.val) && Number.isNaN(ansVal)) {
            obj.classList.add("answer-correct");
        } else {
            obj.classList.add("answer-incorrect");

            let newObjs = [...objs];
            let find = newObjs.findIndex((el) => {
                return Math.abs(el.val - ansVal) < 0.00000001;
            });
            if (find == -1) {
                find = 2;
            }

            let correctAnswer = newObjs[find];
            correctAnswer.classList.add("answer-correct");
        }

        playing = false;
    }

    obj.classList.add("answer");
}

document.querySelector(".next").click();