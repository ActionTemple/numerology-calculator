// run script once DOM content is loaded
document.addEventListener('DOMContentLoaded', function() {

    document.querySelector('#name').addEventListener('click', async function() {

        let name = document.querySelector('input').value;
        let destinyNumber = destiny(name);
        let personalityNumber = personality(name);
        let soulUrgeNumber = soulUrge(name);
        let dateOfBirth = document.querySelector('#start-date').value;
        dateOfBirth = dateOfBirth.replaceAll("-", "");
        let lifePathNumber = reduction(dateOfBirth);
        let [destinyDescription, personalityDescription, soulUrgeDescription,
            lifePathDescription] = await getData('data/numerology.json', destinyNumber,
            personalityNumber, soulUrgeNumber, lifePathNumber);

        document.querySelector('#destiny').innerHTML =
            `<br><strong>Destiny Number: ${destinyNumber}</strong><br>This means ${destinyDescription}`;
        if (personalityNumber > 0) {
            document.querySelector('#personality').innerHTML =
                `<strong>Personality Number: ${personalityNumber}</strong><br>This means ${personalityDescription}`;
        }
        if (soulUrgeNumber > 0) {
            document.querySelector('#soul_urge').innerHTML =
                `<strong>Soul Urge Number: ${soulUrgeNumber}</strong><br>This means ${soulUrgeDescription}`;
        }

        document.querySelector('#life_path').innerHTML =
            `<strong>Life Path Number: ${lifePathNumber}</strong><br>This means ${lifePathDescription}`;

    })


    async function getData(filename, destinyNumber, personalityNumber, soulUrgeNumber,
        lifePathNumber) {

        try {
            const response = await fetch(filename);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const data = await response.json();
            const destiny = Object(data).destiny;
            const personality = Object(data).personality;
            const soulUrge = Object(data).soulUrge;
            const lifePath = Object(data).lifePath;
            return [destiny[destinyNumber], personality[personalityNumber], soulUrge[
                soulUrgeNumber], lifePath[lifePathNumber]];

        } catch (error) {
            console.error(error.message);
        }
    }

    function chartConversion(char) {
        pythagoreanTableChart = [
            { "letter": ["A", "J", "S"], "number": 1 },
            { "letter": ["B", "K", "T"], "number": 2 },
            { "letter": ["C", "L", "U"], "number": 3 },
            { "letter": ["D", "M", "V"], "number": 4 },
            { "letter": ["E", "N", "W"], "number": 5 },
            { "letter": ["F", "O", "X"], "number": 6 },
            { "letter": ["G", "P", "Y"], "number": 7 },
            { "letter": ["H", "Q", "Z"], "number": 8 },
            { "letter": ["I", "R"], "number": 9 },
        ]
        for (letter of pythagoreanTableChart) {
            if (letter["letter"].includes(char)) {
                number = letter["number"];
                return number;
            }
        };
    }

    function reduction(summing) {
        summing = parseInt(summing, 10);
        if (summing == 11) {
            return summing;
        } else if (summing == 22) {
            return summing;
        } else if (summing == 33) {
            return summing;
        } else if (summing < 10) {
            return summing;
        } else {
            summing = summing.toString();
            length = summing.length;
        }
        let tmp = 0;
        for (let i = 0; i < length; i++) {
            tmp += parseInt(summing[i], 10);
        }
        summing = tmp;
        return reduction(summing);
    }

    function destiny(name) {

        let summing = 0;
        for (let i = 0; i < name.length; i++) {
            if (name[i].toLowerCase() !== name[i].toUpperCase()) { //if name[i].isalpha
                summing += chartConversion(name[i].toUpperCase());
            } else {
                continue;
            }
            summing = reduction(summing);
        }
        return summing;
    }

    function personality(name) {
        const vowels = ["A", "E", "I", "O", "U"];
        let summing = 0;
        for (let i = 0; i < name.length; i++) {
            if ((name[i].toLowerCase() !== name[i].toUpperCase()) && (!vowels.includes(name[
                    i].toUpperCase()))) {
                summing += chartConversion(name[i].toUpperCase());
            } else {
                continue;
            }
        }
        summing = reduction(summing);
        return summing;
    }

    function soulUrge(name) {
        const vowels = ["A", "E", "I", "O", "U"];
        let summing = 0;
        let summingY = 0;
        let summingW = 0;
        for (let i = 0; i < name.length; i++) {
            if ((name[i].toLowerCase() !== name[i].toUpperCase()) && (vowels.includes(name[
                    i].toUpperCase()))) {
                summing += chartConversion(name[i].toUpperCase());
            } else if ((name[i].toLowerCase() !== name[i].toUpperCase()) && (!vowels
                    .includes(name[i].toUpperCase()))) {
                if (name[i].toUpperCase() == "Y") {
                    summingY += chartConversion(name[i].toUpperCase());
                } else if (name[i].toUpperCase() == "W") {
                    summingW += chartConversion(name[i].toUpperCase());
                } else {
                    continue;
                }
            } else {
                continue;
            }
        }
        if (summing == 0) {
            summing = summingY;
        }
        if (summing == 0) {
            summing = summingW;
        }
        summing = reduction(summing);
        return summing;
    }

});
