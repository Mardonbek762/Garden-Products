const salewrapper = document.querySelector('.products__content__wrapper');

function getSale(data) {
    salewrapper.innerHTML = '';
    data?.map((item) => {
        salewrapper.innerHTML += `
            <div class="wrapper__card">
           
               ${item.discount ? `<span>-${item.discount}%</span>` : ''}
           
                <img src="${item.img}" alt="">
                <button class="btn">Add to card</button>
                <p>${item.title}</p>
                <div class="wrap">
                    <h3>${Math.floor(item.price)}$</h3>
                    <p>${Math.floor(item.oldPrice)}$</p>
                </div>
            </div>

        `;
    });
}
// getSale();
const url = 'https://6b0fdc95c997849d0c511e60.mockapi.io/';

const dataUser = async () => {
    const resp = await fetch(`${url}/cards`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!resp.ok) {
        throw new Error(`Ошибка: ${resp.status}`);
    }

    const data = await resp.json();

    if (data.length > 0) {
        getSale(data);
    } else {
        console.log('ошибка: data пуста');
    }
};
dataUser();
