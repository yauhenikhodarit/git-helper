export const finalScreenContent = {
    title: { pl: "Twój PIT jest gotowy!", en: "Your PIT is ready!", ua: "Ваш PIT готовий!", ru: "Ваш PIT готов!", by: "Ваш PIT гатовы!" },
    answersLabel: { pl: "Twoje odpowiedzi:", en: "Your answers:", ua: "Ваші відповіді:", ru: "Ваши ответы:", by: "Вашы адказы:" },
    ulgHeader: { pl: "Możliwe ulgi podatkowe:", en: "Possible tax reliefs:", ua: "Можливі податкові пільги:", ru: "Возможные налоговые льготы:", by: "Магчымыя падатковыя льготы:" },
    ulgList: [
        { key: "ulga_na_dzieci", label: { pl: "Ulga na dzieci", en: "Child tax relief", ua: "Пільга на дітей", ru: "Льгота на детей", by: "Падаткавая льгота на дзяцей" }, available: true, estimatedReturn: 1200 },
        { key: "ulga_internetowa", label: { pl: "Ulga internetowa", en: "Internet tax relief", ua: "Пільга на інтернет", ru: "Льгота на интернет", by: "Падаткавая льгота на інтэрнэт" }, available: false, estimatedReturn: 0 },
        { key: "darowizny", label: { pl: "Darowizny", en: "Donations relief", ua: "Пільга на пожертви", ru: "Льгота на пожертвования", by: "Падаткавая льгота на ахвяраванні" }, available: true, estimatedReturn: 200 }
    ],
    disclaimer: {
        pl: "Ten serwis ma wyłącznie charakter informacyjny. Nie wysyłamy PIT za Ciebie. Naszym celem jest pomoc w szybkim i bezbłędnym wypełnieniu formularza oraz uniknięciu problemów prawnych w Polsce.",
        en: "This website is for informational purposes only. We do not submit PIT on your behalf. Our goal is to help you fill out the form quickly and correctly and avoid legal issues in Poland.",
        ua: "Цей сайт носить лише інформаційний характер. Ми не подаємо PIT за вас. Мета — допомогти швидко і безпомилково заповнити форму та уникнути юридичних проблем у Польщі.",
        ru: "Этот сайт носит исключительно информационный характер. Мы не отправляем PIT за вас. Наша цель — помочь быстро и без ошибок заполнить форму и избежать юридических проблем в Польше.",
        by: "Гэты сайт мае выключна інфармацыйны характар. Мы не адпраўляем PIT за вас. Мэта — дапамагчы хутка і без памылак запоўніць форму і пазбегнуць юрыдычных праблем у Польшчы."
    },
    buttons: {
        downloadPDF: { pl: "Pobierz PDF", en: "Download PDF", ua: "Завантажити PDF", ru: "Скачать PDF", by: "Спампаваць PDF" },
        restart: { pl: "Wypełnij ponownie", en: "Fill again", ua: "Заповнити знову", ru: "Заполнить заново", by: "Запоўніць нанова" },
        consult: { pl: "Skonsultuj się z nami", en: "Consult us", ua: "Консультуйтеся з нами", ru: "Проконсультируйтесь с нами", by: "Кансультуйцеся з намі" }
    }
};