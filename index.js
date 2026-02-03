const form = document.getElementById('form');

const data = {}

form.addEventListener('change', e => {
    const {name, value} = e.target;
    data[name] = value
})



form.addEventListener('submit', async e => {
    e.preventDefault();
    const res = await fetch('http://localhost:3000', {
        method: 'POST',
        headers:{
            "Content-type": "application/json"
        },
        body: JSON.stringify(data)
    })
    const template = await res.text();
    document.body.insertAdjacentHTML('beforeend', template);
})