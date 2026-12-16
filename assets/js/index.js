const wrapper = document.querySelector('.swiper-wrapper');
const salewrapper = document.querySelector('.sale-wrapper');

function getCards(data) {
    wrapper.innerHTML = '';
    data?.map((item) => {
        wrapper.innerHTML += `
            <div class="swiper-slide">
                <img src="${item.img}" alt="">
                <p>${item.title}</p>
            </div>

        `;
    });
}
getCards();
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
        getCards(data);
    } else {
        console.log('ошибка: data пуста');
    }
};
dataUser();

const swiper = new Swiper('.mySwiper', {
    loop: true,
    slidesPerView: 4,
    spaceBetween: 20,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    autoplay: {
        delay: 1000,
        disableOnInteraction: false,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
    },

  
});

function getSale(data) {
    salewrapper.innerHTML = '';
    data?.map((item) => {
        salewrapper.innerHTML += `
            <div class="swiper-slide">
                <img src="${item.img}" alt="">
                <p>${item.title}</p>
                <div class="wrap">
                    <h3>${item.price}</h3>
                    <p>${item.oldPrice}</p>
                </div>
            </div>

        `;
    });
}
getSale();


const dataCard = async () => {
    const resp = await fetch(`${url}/dicauntcards`, {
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
        getSale(data)
    } else {
        console.log('ошибка: data пуста');
    }
};

dataCard();

const swiper2 = new Swiper('.saleSwiper', {
    loop: true,
    slidesPerView: 4,
    spaceBetween: 20,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    autoplay: {
        delay: 1000,
        disableOnInteraction: false,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
    },

   
});