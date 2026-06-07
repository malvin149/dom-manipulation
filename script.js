const container = document.querySelector('#container');
const para = document.createElement('p');
const headingSmall = document.createElement('h3');
const outerDiv = document.createElement('div');
const heading = document.createElement('h1');
const cardPara = document.createElement('p');
const labels = ['Apply Now', 'Submit', 'Cancel'];

para.textContent = "Hey I'm red!";
para.style.color = "red";
container.appendChild(para);

headingSmall.textContent = "I'm a blue h3!";
headingSmall.style.color = "blue";
container.appendChild(headingSmall);

outerDiv.style.border = "1px solid black";
outerDiv.style.backgroundColor = "pink";

heading.textContent = "I'm in a div";
cardPara.textContent = "ME TOO!";
outerDiv.appendChild(heading);
outerDiv.appendChild(cardPara);

labels.forEach((label, index) => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.id = `btn${index}`

    btn.addEventListener('click', (e) => {
        console.log(btn.id);
    })

    container.appendChild(btn);
})

container.appendChild(outerDiv);
