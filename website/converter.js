const somInput = document.querySelector('#som');
const usdInput = document.querySelector('#usd');
const eurInput = document.querySelector('#eur');
const kztInput = document.querySelector('#kzt');
const rubInput = document.querySelector('#rub');
const cnyInput = document.querySelector('#cny');


const converter = (element, targetElement, type)=>{
    element.oninput = async()=>{
        try{
            const response = await fetch('converter.json');

            if (!response.ok){
                throw new Error('Network error');
            }

            const data = await response.json();

            switch(type){
                case 'som':
                    targetElement.value = (element.value / data.usd).toFixed(2);
                    eurInput.value = (element.value / data.eur).toFixed(2);
                    kztInput.value = (element.value / data.kzt).toFixed(2);
                    rubInput.value = (element.value / data.rub).toFixed(2);
                    cnyInput.value = (element.value / data.cny).toFixed(2);

                    if (element.value === ''){
                        usdInput.value = '';
                        eurInput.value = '';
                        kztInput.value = '';
                        rubInput.value = '';
                        cnyInput.value = '';
                    }
                    break;

                case 'usd':
                    targetElement.value = (element.value * data.usd).toFixed(2);
                    eurInput.value = (element.value * data.usd / data.eur).toFixed(2);
                    kztInput.value = (element.value * data.usd / data.kzt).toFixed(2);
                    rubInput.value = (element.value * data.usd / data.rub).toFixed(2);
                    cnyInput.value = (element.value * data.usd / data.cny).toFixed(2);

                    if (element.value === ''){
                        somInput.value = '';
                        eurInput.value = '';
                        kztInput.value = '';
                        rubInput.value = '';
                        cnyInput.value = '';
                    }
                    break;

                case 'eur':
                    targetElement.value = (element.value * data.eur).toFixed(2);
                    usdInput.value = (element.value * data.eur / data.usd).toFixed(2);
                    kztInput.value = (element.value * data.eur / data.kzt).toFixed(2);
                    rubInput.value = (element.value * data.eur / data.rub).toFixed(2);
                    cnyInput.value = (element.value * data.eur / data.cny).toFixed(2);

                    if (element.value === ''){
                        somInput.value = '';
                        usdInput.value = '';
                        kztInput.value = '';
                        rubInput.value = '';
                        cnyInput.value = '';
                    }
                    break;

                case 'kzt':
                    targetElement.value = (element.value * data.kzt).toFixed(2);
                    usdInput.value = (element.value * data.kzt / data.usd).toFixed(2);
                    eurInput.value = (element.value * data.kzt / data.eur).toFixed(2);
                    rubInput.value = (element.value * data.kzt / data.rub).toFixed(2);
                    cnyInput.value = (element.value * data.kzt / data.cny).toFixed(2);

                    if (element.value === ''){
                        somInput.value = '';
                        usdInput.value = '';
                        eurInput.value = '';
                        rubInput.value = '';
                        cnyInput.value = '';
                    }
                    break;

                case 'rub':
                    targetElement.value = (element.value * data.rub).toFixed(2);
                    usdInput.value = (element.value * data.rub / data.usd).toFixed(2);
                    eurInput.value = (element.value * data.rub / data.eur).toFixed(2);
                    kztInput.value = (element.value * data.rub / data.kzt).toFixed(2);
                    cnyInput.value = (element.value * data.rub / data.cny).toFixed(2);

                    if (element.value === ''){
                        somInput.value = '';
                        usdInput.value = '';
                        eurInput.value = '';
                        kztInput.value = '';
                        cnyInput.value = '';
                    }
                    break;

                case 'cny':
                    targetElement.value = (element.value * data.cny).toFixed(2);
                    usdInput.value = (element.value * data.cny / data.usd).toFixed(2);
                    eurInput.value = (element.value * data.cny / data.eur).toFixed(2);
                    kztInput.value = (element.value * data.cny / data.kzt).toFixed(2);
                    rubInput.value = (element.value * data.cny / data.rub).toFixed(2);

                    if (element.value === ''){
                        somInput.value = '';
                        usdInput.value = '';
                        eurInput.value = '';
                        kztInput.value = '';
                        rubInput.value = '';
                    }
                    break;

                default:
                    break;
            }

        }catch(error){
            console.error('Ошибка в коде', error);
        }
    };
};


converter(somInput, usdInput, 'som');
converter(usdInput, somInput, 'usd');
converter(eurInput, somInput, 'eur');
converter(kztInput, somInput, 'kzt');
converter(rubInput, somInput, 'rub');
converter(cnyInput, somInput, 'cny');
