document.getElementById('btn').addEventListener('click', function () {
    const changeTitle = document.getElementById('page-title');
    changeTitle.innerText = 'This is Changed Heading'
})


document.getElementById('input-btn').addEventListener('click', function () {
    const nameInput = document.getElementById('input-name');
    const name = nameInput.value;
    const customerName = document.getElementById('Customer-name');
    customerName.innerText = name;
})





document.getElementById('btn-name')
    .addEventListener('click', function () {
        const inputName = document.getElementById('inp-name')
        const name = inputName.value;
        const nameTransfer = document.getElementById('transferName')
        nameTransfer.value = name;

    })




