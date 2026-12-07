
const coinsInput = document.querySelector('#coins');
const gemsInput = document.querySelector('#gems');
const shardsInput = document.querySelector('#shards');
const ticketsInput = document.querySelector('#tickets');
const xpInput = document.querySelector('#xp');


const converter = (element, targetElement, type)=>{
    element.oninput = async()=>{
        try{
            const response = await fetch('converter.json');

            if (!response.ok){
                throw new Error('Network error');
            }

            const data = await response.json();

            switch(type){
                case 'coins':
                    targetElement.value = (element.value / data.gems).toFixed(2);
                    shardsInput.value = (element.value / data.shards).toFixed(2);
                    ticketsInput.value = (element.value / data.tickets).toFixed(2);
                    xpInput.value = (element.value / data.xp).toFixed(2);

                    if (element.value === ''){
                        gemsInput.value = '';
                        shardsInput.value = '';
                        ticketsInput.value = '';
                        xpInput.value = '';
                    }
                    break;

                case 'gems':
                    targetElement.value = (element.value * data.gems).toFixed(2);
                    shardsInput.value = (element.value * data.gems / data.shards).toFixed(2);
                    ticketsInput.value = (element.value * data.gems / data.tickets).toFixed(2);
                    xpInput.value = (element.value * data.gems / data.xp).toFixed(2);

                    if (element.value === ''){
                        coinsInput.value = '';
                        shardsInput.value = '';
                        ticketsInput.value = '';
                        xpInput.value = '';
                    }
                    break;

                case 'shards':
                    targetElement.value = (element.value * data.shards).toFixed(2);
                    gemsInput.value = (element.value * data.shards / data.gems).toFixed(2);
                    ticketsInput.value = (element.value * data.shards / data.tickets).toFixed(2);
                    xpInput.value = (element.value * data.shards / data.xp).toFixed(2);

                    if (element.value === ''){
                        coinsInput.value = '';
                        gemsInput.value = '';
                        ticketsInput.value = '';
                        xpInput.value = '';
                    }
                    break;

                case 'tickets':
                    targetElement.value = (element.value * data.tickets).toFixed(2);
                    gemsInput.value = (element.value * data.tickets / data.gems).toFixed(2);
                    shardsInput.value = (element.value * data.tickets / data.shards).toFixed(2);
                    xpInput.value = (element.value * data.tickets / data.xp).toFixed(2);

                    if (element.value === ''){
                        coinsInput.value = '';
                        gemsInput.value = '';
                        shardsInput.value = '';
                        xpInput.value = '';
                    }
                    break;

                case 'xp':
                    targetElement.value = (element.value * data.xp).toFixed(2);
                    gemsInput.value = (element.value * data.xp / data.gems).toFixed(2);
                    shardsInput.value = (element.value * data.xp / data.shards).toFixed(2);
                    ticketsInput.value = (element.value * data.xp / data.tickets).toFixed(2);

                    if (element.value === ''){
                        coinsInput.value = '';
                        gemsInput.value = '';
                        shardsInput.value = '';
                        ticketsInput.value = '';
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


converter(coinsInput, gemsInput, 'coins');
converter(gemsInput, coinsInput, 'gems');
converter(shardsInput, coinsInput, 'shards');
converter(ticketsInput, coinsInput, 'tickets');
converter(xpInput, coinsInput, 'xp');
