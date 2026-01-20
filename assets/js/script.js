const generatBtn = document.querySelector('button');
const container = document.querySelector('.container');

const maxPaletteBox = 10;


const generatBtnPalette = () => {
    container.innerHTML = "";
    for (let i = 0; i < maxPaletteBox; i++) {

        let randomHex = Math.floor(Math.random() * 0xffffff).toString(16);
        randomHex = `#${randomHex.padStart(6, "0")}`;

        const color = document.createElement('div');

        color.classList.add('color');

        color.innerHTML = `<div class="react-box" style='background:${randomHex}'></div>
        <span class="hex-value">${randomHex}</span>`;


        color.addEventListener('click', () => {
            navigator.clipboard.writeText(randomHex);

            const hexSpan = color.querySelector('.hex-value');

            const oldText = hexSpan.innerText;

            hexSpan.innerText = "Copied ✅";


            setTimeout(() => {
                hexSpan.innerText = oldText;
            }, 1000)
        })

        container.appendChild(color);
    }
}

generatBtnPalette()
generatBtn.addEventListener('click', generatBtnPalette)